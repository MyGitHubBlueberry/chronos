import { DateTime } from 'luxon';
import DbEvent from '../models/event.js';
import DbEventModification from '../models/eventModification.js';
import { DbCalendar } from '../models/calendar.js';
import { DirectInvite } from '../models/invite.js';
import InviteStatuses from '../models/inviteStatuses.js';
import NotificationTypes from '../models/notificationTypes.js';
import { AppError, BadRequestError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES, ERROR_CODES } from '../utils/error-messages.js';
import { expandOccurrences, resolveOccurrence, applyModification, resolveCalendarTimezone, resolveSeriesTimezone } from './recurrence.js';
import { notify } from './notification.js';
import logger from '../utils/logger.js';

const sameInstant = (a, b) => new Date(a).getTime() === new Date(b).getTime();

const calendarDay = (date, zone) => DateTime.fromISO(DateTime.fromJSDate(date, { zone }).toISODate(), { zone: 'UTC' });

async function lookupOccurrence(event, occurrenceStartAt, calendar) {
  if (!event.recurrence) return { reason: ERROR_CODES.EVENT_NOT_RECURRING };
  const occurrence = resolveOccurrence(event, occurrenceStartAt, await resolveCalendarTimezone(calendar));
  if (!occurrence) return { reason: ERROR_CODES.NOT_AN_OCCURRENCE };
  const modification = await DbEventModification.findOne({ event: event._id, occurrence_start_at: occurrenceStartAt });
  if (modification?.is_cancelled) return { reason: ERROR_CODES.OCCURRENCE_CANCELLED };
  return { occurrence: applyModification(occurrence, modification) };
}

export async function assertInvitableOccurrence(event, occurrenceStartAt, calendar) {
  const { reason, occurrence } = await lookupOccurrence(event, occurrenceStartAt, calendar);
  if (reason) throw new BadRequestError(ERROR_MESSAGES[reason], reason);
  return occurrence;
}

export function formatOccurrenceStart(event, startAt, timezone) {
  const local = DateTime.fromJSDate(startAt, { zone: event.is_all_day ? 'UTC' : timezone || 'UTC' }).setLocale('en');
  return event.is_all_day ? local.toFormat('d LLL yyyy') : local.toFormat('d LLL yyyy, HH:mm ZZZZ');
}

const SETTLE_ATTEMPTS = 6;
const SETTLE_DELAY_MS = 50;
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

const unavailable = () => new AppError(ERROR_MESSAGES.OCCURRENCE_UNAVAILABLE, 409, ERROR_CODES.OCCURRENCE_UNAVAILABLE);

async function judgeInvite(inviteId) {
  const invite = await DirectInvite.findById(inviteId);
  if (!invite) throw new NotFoundError(ERROR_MESSAGES.MISSING_INVITE);
  const event = await DbEvent.findOne({ _id: invite.event, calendar: invite.calendar });
  if (!event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
  const calendar = await DbCalendar.findById(invite.calendar);
  if (!calendar) throw new NotFoundError(ERROR_MESSAGES.MISSING_CALENDAR);
  const { reason } = await lookupOccurrence(event, invite.occurrence_start_at, calendar);
  return { invite, event, reason };
}

export async function ensureOccurrenceAvailable(invite) {
  let state;
  for (let attempt = 0; attempt < SETTLE_ATTEMPTS; attempt++) {
    if (attempt) await sleep(SETTLE_DELAY_MS);
    state = await judgeInvite(invite._id);
    if (!state.reason) return state;
  }
  const expired = await DirectInvite.updateOne({
    _id: invite._id,
    occurrence_start_at: state.invite.occurrence_start_at,
    status: { $in: [InviteStatuses.Pending, InviteStatuses.Accepting] },
  }, { $set: { status: InviteStatuses.Expired } });
  if (!expired.modifiedCount) {
    state = await judgeInvite(invite._id);
    if (!state.reason) return state;
  }
  throw unavailable();
}

export async function addOccurrenceAttendee(invite, userId) {
  for (let attempt = 0; attempt < SETTLE_ATTEMPTS; attempt++) {
    const { invite: current, event } = await ensureOccurrenceAvailable(invite);
    const entry = { user: userId, occurrence_start_at: current.occurrence_start_at };
    await DbEvent.updateOne({
      _id: event._id,
      attendees: { $ne: userId },
      occurrence_attendees: { $not: { $elemMatch: entry } },
    }, { $push: { occurrence_attendees: entry } });

    const after = await judgeInvite(invite._id);
    if (!after.reason && after.event._id.equals(event._id) && sameInstant(after.invite.occurrence_start_at, entry.occurrence_start_at)) return;
    await DbEvent.updateOne({ _id: event._id }, { $pull: { occurrence_attendees: entry } });
  }
  throw unavailable();
}

export async function releaseOccurrenceAttendance(eventId, userId) {
  await DbEvent.updateOne({ _id: eventId }, { $pull: { occurrence_attendees: { user: userId } } });
}

export async function removeOccurrenceAttendee(eventId, userId, occurrenceStartAt) {
  return DbEvent.updateOne({ _id: eventId }, {
    $pull: { occurrence_attendees: { user: userId, occurrence_start_at: occurrenceStartAt } },
  });
}

async function settleInvites(filter) {
  await DirectInvite.updateMany({ ...filter, status: InviteStatuses.Pending }, { $set: { status: InviteStatuses.Expired } });
  await DirectInvite.updateMany({ ...filter, status: InviteStatuses.Accepted }, { $set: { status: InviteStatuses.Expired } });
}

export async function declineUnbackedDatedInvites(eventId, userId) {
  const event = await DbEvent.findById(eventId).select('occurrence_attendees');
  const kept = (event?.occurrence_attendees ?? []).filter(entry => entry.user.equals(userId)).map(entry => entry.occurrence_start_at);
  return DirectInvite.updateMany(
    { event: eventId, invited_user: userId, occurrence_start_at: { $ne: null, $nin: kept }, status: InviteStatuses.Accepted },
    { $set: { status: InviteStatuses.Declined } },
  );
}

async function reconcileEntries(eventId) {
  const backing = await DirectInvite.find({
    event: eventId,
    occurrence_start_at: { $ne: null },
    invited_user: { $ne: null },
    status: { $in: [InviteStatuses.Accepting, InviteStatuses.Accepted] },
  }).select('invited_user occurrence_start_at status');
  const event = await DbEvent.findById(eventId).select('attendees occurrence_attendees');
  if (!event || !backing.length) return;

  const keyOf = (user, date) => `${user}:${date.getTime()}`;
  const wanted = new Set(backing.map(invite => keyOf(invite.invited_user, invite.occurrence_start_at)));
  const backed = new Set(backing.map(invite => String(invite.invited_user)));
  const present = new Set(event.occurrence_attendees.map(entry => keyOf(entry.user, entry.occurrence_start_at)));

  for (const entry of event.occurrence_attendees) {
    if (backed.has(String(entry.user)) && !wanted.has(keyOf(entry.user, entry.occurrence_start_at))) {
      await DbEvent.updateOne({ _id: eventId }, { $pull: { occurrence_attendees: { user: entry.user, occurrence_start_at: entry.occurrence_start_at } } });
    }
  }
  for (const invite of backing) {
    const entry = { user: invite.invited_user, occurrence_start_at: invite.occurrence_start_at };
    if (invite.status !== InviteStatuses.Accepted || present.has(keyOf(entry.user, entry.occurrence_start_at))) continue;
    if (!await DirectInvite.exists({ _id: invite._id, status: InviteStatuses.Accepted })) continue;
    await DbEvent.updateOne({
      _id: eventId,
      attendees: { $ne: entry.user },
      occurrence_attendees: { $not: { $elemMatch: entry } },
    }, { $push: { occurrence_attendees: entry } });
  }
}

export async function expireOccurrenceInvites(eventId, occurrenceStartAt) {
  await DirectInvite.updateMany(
    { event: eventId, occurrence_start_at: occurrenceStartAt, status: InviteStatuses.Pending },
    { $set: { status: InviteStatuses.Expired } },
  );
}

export async function discardOccurrenceAttendance(eventId, since) {
  await DbEvent.updateOne({ _id: eventId }, { $pull: { occurrence_attendees: { occurrence_start_at: { $gte: since } } } });
  await settleInvites({ event: eventId, occurrence_start_at: { $gte: since } });
}

export function attendanceSince(event, since) {
  return { ...event.toObject(), occurrence_attendees: event.occurrence_attendees.filter(entry => entry.occurrence_start_at >= since) };
}

function mapDates(dates, { from, to, since, timezone, fromTimezone }) {
  const fromZone = resolveSeriesTimezone(from, fromTimezone);
  const toZone = resolveSeriesTimezone(to, timezone);
  const shift = calendarDay(to.start_at, toZone).diff(calendarDay(since ?? from.start_at, fromZone), 'days').days;

  return new Map(dates.map(date => {
    const day = DateTime.fromISO(calendarDay(date, fromZone).plus({ days: shift }).toISODate(), { zone: toZone });
    const start = day.toJSDate();
    const end = day.plus({ days: 1 }).toJSDate();
    const target = to.recurrence
      ? expandOccurrences(to, start, end, [], timezone).find(occurrence => occurrence.occurrence_start_at >= start && occurrence.occurrence_start_at < end)
      : null;
    return [date.getTime(), target?.occurrence_start_at ?? null];
  }));
}

function remapEntriesPipeline(from, to) {
  const current = '$$entry.occurrence_start_at';
  return [{
    $set: {
      occurrence_attendees: {
        $filter: {
          input: {
            $map: {
              input: '$occurrence_attendees',
              as: 'entry',
              in: {
                user: '$$entry.user',
                occurrence_start_at: {
                  $let: {
                    vars: { index: { $indexOfArray: [{ $literal: from }, current] } },
                    in: { $cond: [{ $lt: ['$$index', 0] }, current, { $arrayElemAt: [{ $literal: to }, '$$index'] }] },
                  },
                },
              },
            },
          },
          as: 'entry',
          cond: { $ne: ['$$entry.occurrence_start_at', null] },
        },
      },
    },
  }];
}

export async function transferOccurrenceAttendance({ from, to, since = null, calendar, actor, previousTimezone }) {
  const inScope = since ? { $gte: since } : { $ne: null };
  const current = await DbEvent.findById(from._id).select('occurrence_attendees');
  if (!current) return;
  const entries = current.occurrence_attendees.filter(entry => !since || entry.occurrence_start_at >= since);
  const invites = await DirectInvite.find({ event: from._id, occurrence_start_at: inScope }).select('occurrence_start_at');
  const dates = [...new Map([...entries, ...invites].map(item => [item.occurrence_start_at.getTime(), item.occurrence_start_at])).values()];
  if (!dates.length) return;

  const timezone = await resolveCalendarTimezone(calendar);
  const targets = mapDates(dates, { from, to, since, timezone, fromTimezone: previousTimezone ?? timezone });
  const sameEvent = from._id.equals(to._id);

  const dropped = dates.filter(date => !targets.get(date.getTime()));
  const droppedInvites = invites.filter(invite => !targets.get(invite.occurrence_start_at.getTime())).map(invite => invite._id);
  if (droppedInvites.length) await settleInvites({ _id: { $in: droppedInvites } });

  const moving = dates.filter(date => targets.get(date.getTime()) && (!sameEvent || !sameInstant(date, targets.get(date.getTime()))));
  const movingInvites = await DirectInvite.find({ event: from._id, occurrence_start_at: { $in: moving } }).select('occurrence_start_at');
  const direction = invite => Math.sign(targets.get(invite.occurrence_start_at.getTime()) - invite.occurrence_start_at);
  const ordered = [
    ...movingInvites.filter(invite => direction(invite) > 0).sort((a, b) => b.occurrence_start_at - a.occurrence_start_at),
    ...movingInvites.filter(invite => direction(invite) < 0).sort((a, b) => a.occurrence_start_at - b.occurrence_start_at),
  ];
  let operations = ordered.map(invite => ({
    updateOne: {
      filter: { _id: invite._id },
      update: { $set: { event: to._id, occurrence_start_at: targets.get(invite.occurrence_start_at.getTime()) } },
    },
  }));
  while (operations.length) {
    try {
      await DirectInvite.bulkWrite(operations, { ordered: true });
      break;
    } catch (err) {
      const failure = err.writeErrors?.[0];
      if (failure?.code !== 11000) throw err;
      const expired = await DirectInvite.updateOne(
        { _id: operations[failure.index].updateOne.filter._id, status: InviteStatuses.Pending },
        { $set: { status: InviteStatuses.Expired } },
      );
      operations = operations.slice(failure.index + expired.modifiedCount);
    }
  }

  if (sameEvent) {
    await DbEvent.updateOne({ _id: to._id }, remapEntriesPipeline(dates, dates.map(date => targets.get(date.getTime()))), { updatePipeline: true });
  } else {
    const kept = entries
      .filter(entry => targets.get(entry.occurrence_start_at.getTime()))
      .map(entry => ({ user: entry.user, occurrence_start_at: targets.get(entry.occurrence_start_at.getTime()) }));
    await DbEvent.updateOne({ _id: to._id }, { $push: { occurrence_attendees: { $each: kept } } });
    if (entries.length) {
      const pairs = entries.map(entry => ({ user: entry.user, occurrence_start_at: entry.occurrence_start_at }));
      await DbEvent.updateOne({ _id: from._id }, [{
        $set: {
          occurrence_attendees: {
            $filter: {
              input: '$occurrence_attendees',
              as: 'entry',
              cond: { $not: [{ $in: [{ user: '$$entry.user', occurrence_start_at: '$$entry.occurrence_start_at' }, { $literal: pairs }] }] },
            },
          },
        },
      }], { updatePipeline: true });
    }
  }

  await reconcileEntries(to._id);
  for (const date of dropped) {
    const users = entries.filter(entry => sameInstant(entry.occurrence_start_at, date)).map(entry => entry.user);
    if (!users.length) continue;
    await notify(NotificationTypes.EventCancelled, { ...from, occurrence_start_at: date }, {
      calendar, actor, users, payload: { occurrence_start_at: date, is_all_day: Boolean(from.is_all_day) },
    });
  }
}

export async function remapOwnedCalendarsTimezone(ownerId, previousTimezone) {
  const calendars = await DbCalendar.find({ owner: ownerId, is_holiday: false });
  for (const calendar of calendars) {
    const eventIds = await DirectInvite.distinct('event', { calendar: calendar._id, occurrence_start_at: { $ne: null } });
    const events = await DbEvent.find({
      calendar: calendar._id,
      recurrence: { $ne: null },
      is_all_day: { $ne: true },
      $or: [{ _id: { $in: eventIds } }, { 'occurrence_attendees.0': { $exists: true } }],
    });
    for (const event of events) {
      await transferOccurrenceAttendance({ from: event.toObject(), to: event, calendar, previousTimezone, actor: ownerId })
        .catch(err => logger.error({ err, eventId: event._id }, 'Failed to remap occurrence attendance after timezone change'));
    }
  }
}

export function presentAttendance(data, viewerId, { occurrenceStartAt, restrict = false } = {}) {
  const { occurrence_attendees: entries = [], ...rest } = data;
  const viewer = String(viewerId);
  const seriesAttendees = rest.attendees ?? [];
  const forOccurrence = occurrenceStartAt ? entries.filter(entry => sameInstant(entry.occurrence_start_at, occurrenceStartAt)) : [];
  const isSeriesAttendee = seriesAttendees.some(id => String(id) === viewer);
  const isOccurrenceAttendee = !isSeriesAttendee && forOccurrence.some(entry => String(entry.user) === viewer);
  if (restrict && !isSeriesAttendee && !isOccurrenceAttendee) return null;

  return {
    ...rest,
    attendees: [...seriesAttendees, ...forOccurrence.map(entry => entry.user)],
    occurrence_attendee: isOccurrenceAttendee,
  };
}
