import mongoose from 'mongoose';
import DbEvent, { Arrangement, Task, Reminder } from '../models/event.js';
import { DbCalendar } from '../models/calendar.js';
import DbCategory from '../models/category.js';
import DbEventModification from '../models/eventModification.js';
import EventModificationController from './event-modification-controller.js';
import { DirectInvite } from '../models/invite.js';
import InviteStatuses from '../models/inviteStatuses.js';
import EventTypes from '../models/eventTypes.js';
import RecurrenceEndModes from '../models/recurrenceEndModes.js';
import { eventCreateSchema } from '../validators/event-validator.js';
import { BadRequestError, ValidationError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { notify } from '../services/notification.js';
import NotificationTypes from '../models/notificationTypes.js';
import { expandOccurrences, resolveOccurrence, applyModification, recurrenceIncludes, resolveCalendarTimezone } from '../services/recurrence.js';
import RecurrenceEditScopes from '../models/recurrenceEditScopes.js';
import ReminderAnchors from '../models/reminderAnchors.js';
import { resolveReminder, offsetToMs } from '../services/reminder.js';
import { assertCalendarMutable } from '../middlewares/calendar-middleware.js';

const eventModels = {
  [EventTypes.Arrangement]: Arrangement,
  [EventTypes.Task]: Task,
  [EventTypes.Reminder]: Reminder,
};

// A reminder tracking "all occurrences" or "this and following" of its related event has no
// recurrence of its own (it borrows the host's), so it must be excluded here and instead expanded
// into one virtual row per host occurrence below, alongside the host's own expansion.
const seriesReminderFilter = {
  type: EventTypes.Reminder,
  anchor: { $ne: ReminderAnchors.Absolute },
  $or: [
    { occurrence_scope: { $in: [RecurrenceEditScopes.ThisAndFuture, RecurrenceEditScopes.All] } },
    { occurrence_scope: null, related_occurrence_start_at: null },
  ],
};

async function fetchOccurrences(filter, from, to, resolveTimezone) {
  const nonRecurring = await DbEvent.find({
    ...filter,
    recurrence: null,
    start_at: { $lt: to },
    $nor: [seriesReminderFilter],
    $or: [
      { end_at: { $gt: from } },
      { end_at: null, start_at: { $gte: from } },
    ],
  });

  const occurrences = nonRecurring.map(event => {
    const data = event.toObject();
    return { ...data, occurrence_start_at: data.start_at, is_recurring: false };
  });

  const recurring = await DbEvent.find({ ...filter, recurrence: { $ne: null } });
  if (!recurring.length) return occurrences;

  const modifications = await DbEventModification.find({ event: { $in: recurring.map(event => event._id) } });
  const timezone = await resolveTimezone();
  const hostsById = new Map();
  for (const event of recurring) {
    const overrides = modifications.filter(modification => modification.event.equals(event._id));
    hostsById.set(String(event._id), { event, overrides });
    for (const occurrence of expandOccurrences(event, from, to, overrides, timezone)) {
      const data = event.toObject();
      delete data.recurrence;
      occurrences.push({ ...data, is_recurring: true, ...occurrence });
    }
  }

  const seriesReminders = await DbEvent.find({
    ...filter,
    ...seriesReminderFilter,
    related_event: { $in: recurring.map(event => event._id) },
  });
  for (const reminder of seriesReminders) {
    const host = hostsById.get(String(reminder.related_event));
    if (!host) continue;

    const offsetMs = offsetToMs(reminder.offset, reminder.offset_unit);
    const anchor = reminder.occurrence_scope === RecurrenceEditScopes.ThisAndFuture ? reminder.related_occurrence_start_at : null;
    const hostOccurrences = expandOccurrences(host.event, from, new Date(to.getTime() + offsetMs), host.overrides, timezone);
    const data = reminder.toObject();
    for (const hostOccurrence of hostOccurrences) {
      if (anchor && hostOccurrence.occurrence_start_at < anchor) continue;
      const shiftedStart = new Date(hostOccurrence.start_at.getTime() - offsetMs);
      if (shiftedStart < from || shiftedStart >= to) continue;
      occurrences.push({ ...data, is_recurring: true, occurrence_start_at: shiftedStart, start_at: shiftedStart, end_at: undefined });
    }
  }

  return occurrences;
}

async function prepareEvent(body, calendar, event) {
  const fields = ['type', 'title', 'description', 'start_at', 'end_at', 'is_all_day', 'color', 'category', 'duration_minutes', 'is_done',
    'recurrence', 'related_event', 'related_occurrence_start_at', 'occurrence_scope', 'anchor', 'offset', 'offset_unit'];
  const data = event ? Object.fromEntries(fields.filter(field => event[field] !== undefined && event[field] !== null)
    .map(field => [field, event[field]])) : {};
  Object.assign(data, body);

  if (data.type === EventTypes.Reminder && data.anchor && data.anchor !== ReminderAnchors.Absolute) {
    const timezone = await resolveCalendarTimezone(calendar);
    const reminder = await resolveReminder(data, calendar._id, timezone);
    data.start_at = reminder.start_at;
  } else if (data.type === EventTypes.Reminder && data.related_event) {
    const related = await DbEvent.exists({ _id: data.related_event, calendar: calendar._id, type: { $ne: EventTypes.Reminder } });
    if (!related) throw new BadRequestError('Related event must be an arrangement or task in the same calendar.');
  }

  if (data.type === EventTypes.Reminder && data.related_event && !data.color) {
    const related = await DbEvent.findOne({ _id: data.related_event, calendar: calendar._id });
    if (related) {
      const category = related.category ? await DbCategory.findById(related.category) : null;
      data.color = related.color ?? category?.color ?? calendar.color ?? null;
    }
  }

  if (data.is_all_day && !data.end_at && data.type !== EventTypes.Arrangement) {
    data.end_at = new Date(data.start_at.getTime() + 86400000);
  }

  if (data.type === EventTypes.Arrangement) {
    if (body.end_at) {
      const duration = (data.end_at - data.start_at) / 60000;
      if (body.duration_minutes !== undefined && body.duration_minutes !== duration) {
        throw new BadRequestError('Duration must match the event dates.');
      }
      data.duration_minutes = duration;
    } else {
      data.duration_minutes ??= event?.end_at ? (event.end_at - event.start_at) / 60000 : (data.is_all_day ? 1440 : 60);
      data.end_at = new Date(data.start_at.getTime() + data.duration_minutes * 60000);
    }
  }

  const input = { ...data };
  for (const field of ['start_at', 'end_at', 'related_occurrence_start_at']) {
    if (input[field] instanceof Date) input[field] = input[field].toISOString();
  }
  if (input.category) input.category = input.category.toString();
  if (input.related_event) input.related_event = input.related_event.toString();
  if (input.recurrence) input.recurrence = JSON.parse(JSON.stringify(input.recurrence));

  const result = eventCreateSchema.safeParse(input);
  if (!result.success) throw new ValidationError(ERROR_MESSAGES.VALIDATION_FAILED, result.error.flatten());

  if (result.data.category && !await DbCategory.exists({ _id: result.data.category, calendar: calendar._id })) {
    throw new BadRequestError('Category does not belong to the calendar.');
  }

  return result.data;
}

export default class EventController {
  static async create(req, res) {
    const data = await prepareEvent(req.body, req.calendar);
    const event = await eventModels[data.type].create({ ...data, author: req.user.id, calendar: req.calendar._id });
    if (!req.calendar.is_holiday) {
      await notify(NotificationTypes.EventCreated, event, { calendar: req.calendar, actor: req.user.id });
    }
    res.status(201).json(event);
  }

  static async get(req, res) {
    const { occurrence_start_at } = req.validatedQuery;
    if (!occurrence_start_at || !req.event.recurrence) {
      return res.json({ ...req.event.toObject(), is_recurring: Boolean(req.event.recurrence) });
    }

    const timezone = await resolveCalendarTimezone(req.calendar);
    const occurrence = resolveOccurrence(req.event, occurrence_start_at, timezone);
    if (!occurrence) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);

    const modification = await DbEventModification.findOne({ event: req.event._id, occurrence_start_at });
    if (modification?.is_cancelled) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
    const data = req.event.toObject();
    delete data.recurrence;
    res.json({ ...data, is_recurring: true, ...applyModification(occurrence, modification) });
  }

  static async listReminders(req, res) {
    const reminders = await DbEvent.find({
      calendar: req.calendar._id,
      type: EventTypes.Reminder,
      related_event: req.event._id,
    }).sort({ start_at: 1 });
    res.json(reminders.map(reminder => reminder.toObject()));
  }

  static async getAll(req, res) {
    const { from, to, page, limit, type, category } = req.validatedQuery;
    const typeFilter = type !== undefined ? { type } : {};

    let occurrences = await fetchOccurrences(
      { calendar: req.calendar._id, ...typeFilter }, from, to, () => resolveCalendarTimezone(req.calendar),
    );

    if (req.calendar.is_default) {
      const sharedEventIds = await DbEvent.find(
        { attendees: req.user.id, calendar: { $ne: req.calendar._id }, ...typeFilter }, '_id calendar',
      );
      const sharedCalendarIds = [...new Set(sharedEventIds.map(event => String(event.calendar)))];
      for (const calendarId of sharedCalendarIds) {
        const sharedCalendar = await DbCalendar.findById(calendarId);
        if (!sharedCalendar) continue;
        const sharedOccurrences = await fetchOccurrences(
          { calendar: sharedCalendar._id, attendees: req.user.id, ...typeFilter }, from, to,
          () => resolveCalendarTimezone(sharedCalendar),
        );
        const sharedCategories = await DbCategory.find({ calendar: sharedCalendar._id });
        const sharedCategoriesById = new Map(sharedCategories.map(category => [String(category._id), category]));
        for (const occurrence of sharedOccurrences) {
          if (!occurrence.color) {
            const category = occurrence.category && sharedCategoriesById.get(String(occurrence.category));
            occurrence.color = category?.color || sharedCalendar.color || null;
          }
        }
        occurrences = occurrences.concat(sharedOccurrences);
      }
    }

    occurrences.sort((a, b) => a.start_at - b.start_at
      || String(a._id).localeCompare(String(b._id))
      || a.occurrence_start_at - b.occurrence_start_at);

    const filtered = category === undefined ? occurrences : occurrences.filter(occurrence => String(occurrence.category) === category.toLowerCase());
    const total = filtered.length;
    const skip = (page - 1) * limit;
    res.json({ data: filtered.slice(skip, skip + limit), page, limit, total, total_pages: Math.ceil(total / limit) });
  }

  static async update(req, res) {
    const { occurrence_start_at, scope } = req.validatedQuery;

    if (req.event.recurrence && scope !== RecurrenceEditScopes.All) {
      const timezone = await resolveCalendarTimezone(req.calendar);
      const occurrence = resolveOccurrence(req.event, occurrence_start_at, timezone);
      if (!occurrence) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);

      if (scope === RecurrenceEditScopes.This) {
        return EventModificationController.updateOccurrence(req, res);
      } else {
        let end = req.event.recurrence.end;
        if (end?.mode === RecurrenceEndModes.Count) {
          const occurredBefore = expandOccurrences(req.event, req.event.start_at, occurrence_start_at, [], timezone).length;
          end = { mode: RecurrenceEndModes.Count, count: Math.max(end.count - occurredBefore, 1) };
        }

        const occurrenceAsEvent = req.event.toObject();
        occurrenceAsEvent.start_at = occurrence.start_at;
        occurrenceAsEvent.end_at = occurrence.end_at;

        const newData = await prepareEvent(req.body, req.calendar, occurrenceAsEvent);
        const newRecurrence = { ...newData.recurrence, end };
        if (!recurrenceIncludes(newRecurrence, newData.start_at, timezone)) {
          throw new BadRequestError('start_at does not match the recurrence pattern.');
        }

        const untilAt = new Date(occurrence_start_at.getTime() - 1);
        await DbEvent.updateOne({ _id: req.event._id }, {
          $set: { 'recurrence.end.mode': RecurrenceEndModes.Until, 'recurrence.end.until_at': untilAt },
          $unset: { 'recurrence.end.count': '' },
        });
        await DbEventModification.deleteMany({ event: req.event._id, occurrence_start_at: { $gte: occurrence_start_at } });

        const newEvent = await eventModels[newData.type].create({
          ...newData,
          author: req.event.author,
          calendar: req.calendar._id,
          recurrence: newRecurrence,
          attendees: req.event.attendees,
        });
        await notify(NotificationTypes.EventUpdated, newEvent, {
          calendar: req.calendar, actor: req.user.id, payload: { changes: { scope } },
        });
        return res.status(201).json(newEvent);
      }
    }

    const data = await prepareEvent(req.body, req.calendar, req.event);
    if (data.recurrence && !recurrenceIncludes(data.recurrence, data.start_at, await resolveCalendarTimezone(req.calendar))) {
      throw new BadRequestError('start_at does not match the recurrence pattern.');
    }
    const changes = {};
    for (const field of ['start_at', 'end_at', 'is_all_day']) {
      const from = req.event[field];
      const to = data[field];
      if ((from instanceof Date ? from.getTime() : from) !== (to instanceof Date ? to.getTime() : to)) {
        changes[field] = { from, to };
      }
    }
    const scheduleChanged = ['start_at', 'related_event', 'related_occurrence_start_at', 'anchor', 'offset', 'offset_unit']
      .some(field => String(req.event[field] ?? '') !== String(data[field] ?? ''));
    if (scheduleChanged) {
      req.event.notified_at = null;
      req.event.notification_claimed_at = null;
    }
    Object.assign(req.event, data);
    await req.event.save();
    if (Object.keys(changes).length) {
      await notify(NotificationTypes.EventUpdated, req.event, {
        calendar: req.calendar, actor: req.user.id, payload: { changes },
      });
    }
    res.json(req.event);
  }

  static async delete(req, res) {
    const { occurrence_start_at, scope } = req.validatedQuery;

    if (req.event.recurrence && scope !== RecurrenceEditScopes.All) {
      const occurrence = resolveOccurrence(req.event, occurrence_start_at, await resolveCalendarTimezone(req.calendar));
      if (!occurrence) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);

      if (scope === RecurrenceEditScopes.This) {
        req.body = { is_cancelled: true };
        return EventModificationController.updateOccurrence(req, res);
      } else {
        const untilAt = new Date(occurrence_start_at.getTime() - 1);
        const event = await DbEvent.findOneAndUpdate({ _id: req.event._id, calendar: req.calendar._id }, {
          $set: { 'recurrence.end.mode': RecurrenceEndModes.Until, 'recurrence.end.until_at': untilAt },
          $unset: { 'recurrence.end.count': '' },
        }, { new: true });
        if (!event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        await DbEventModification.deleteMany({ event: event._id, occurrence_start_at: { $gte: occurrence_start_at } });
        await notify(NotificationTypes.EventCancelled, event, { calendar: req.calendar, actor: req.user.id });
        return res.status(204).end();
      }
    }

    const event = await DbEvent.findOneAndDelete({ _id: req.event._id, calendar: req.calendar._id });
    if (!event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
    await notify(NotificationTypes.EventCancelled, event, { calendar: req.calendar, actor: req.user.id });
    res.status(204).end();
  }

  static async removeAttendee(req, res) {
    assertCalendarMutable(req.calendar);
    await DbEvent.updateOne({ _id: req.event._id }, { $pull: { attendees: req.params.user_id } });
    await DirectInvite.updateMany(
      {
        calendar: req.calendar._id,
        event: req.event._id,
        invited_user: new mongoose.Types.ObjectId(req.params.user_id),
        status: InviteStatuses.Accepted,
      },
      { $set: { status: InviteStatuses.Declined } },
    );
    res.status(204).end();
  }
}
