import DbEvent from '../models/event.js';
import DbNotification from '../models/notification.js';
import DbEventModification from '../models/eventModification.js';
import { DbCalendar } from '../models/calendar.js';
import EventTypes from '../models/eventTypes.js';
import NotificationTypes from '../models/notificationTypes.js';
import { createNotifications } from './notification.js';
import { expandOccurrences } from './recurrence.js';
import logger from '../utils/logger.js';
import ReminderAnchors from '../models/reminderAnchors.js';
import { resolveReminder } from './reminder.js';
import { BadRequestError } from '../utils/error.js';

const POLL_INTERVAL_MS = 60000;
const CLAIM_LIFETIME_MS = 5 * 60000;
const UPCOMING_INTERVAL_MS = 15 * 60000;

export async function runNotificationJob() {
  const calendars = await DbCalendar.find({ is_archived: false, is_holiday: false }, '_id owner')
    .populate({ path: 'owner', select: 'timezone' });
  if (!calendars.length) return;
  const calendarIds = calendars.map(calendar => calendar._id);
  const timezoneByCalendar = new Map(calendars.map(calendar => [String(calendar._id), calendar.owner?.timezone || 'UTC']));

  await runNonRecurringPass(calendarIds);
  await runRecurringPass(calendarIds, timezoneByCalendar);
  await runRelativePass(calendarIds, timezoneByCalendar);
}

async function runNonRecurringPass(calendarIds) {
  for (let i = 0; i < 100; i++) {
    const now = new Date();
    const event = await DbEvent.findOneAndUpdate({
      calendar: { $in: calendarIds },
      recurrence: null,
      notified_at: null,
      $and: [
        {
          $or: [
            { notification_claimed_at: null },
            { notification_claimed_at: { $lte: new Date(now.getTime() - CLAIM_LIFETIME_MS) } },
          ]
        },
        {
          $or: [
            { type: EventTypes.Reminder, anchor: { $in: [ReminderAnchors.Absolute, null] }, start_at: { $lte: now } },
            { type: EventTypes.Task, is_done: false, start_at: { $lte: now } },
            { type: EventTypes.Arrangement, start_at: { $gt: now, $lte: new Date(now.getTime() + UPCOMING_INTERVAL_MS) } },
          ]
        },
      ],
    }, { $set: { notification_claimed_at: now } }, {
      new: true,
      sort: { start_at: 1, _id: 1 },
    }).select('+notified_at +notification_claimed_at');
    if (!event) return;

    const type = event.type === EventTypes.Arrangement ? NotificationTypes.EventUpcoming : NotificationTypes.ReminderDue;
    await createNotifications(type, event, {
      key: `${type}:${event._id}:${event.start_at.toISOString()}`,
      payload: { start_at: event.start_at },
    });
    await DbEvent.updateOne({ _id: event._id, start_at: event.start_at, notification_claimed_at: now }, {
      $set: { notified_at: new Date(), notification_claimed_at: null },
    });
  }
}

async function runRecurringPass(calendarIds, timezoneByCalendar) {
  const now = new Date();
  const horizon = new Date(now.getTime() + UPCOMING_INTERVAL_MS);
  const claimCutoff = new Date(now.getTime() - CLAIM_LIFETIME_MS);

  const candidates = await DbEvent.find({
    calendar: { $in: calendarIds },
    recurrence: { $ne: null },
    $or: [
      { notification_claimed_at: null },
      { notification_claimed_at: { $lte: claimCutoff } },
    ],
  }).select('+notified_at +notification_claimed_at');

  for (const event of candidates) {
    const timezone = timezoneByCalendar.get(String(event.calendar)) ?? 'UTC';
    const type = event.type === EventTypes.Arrangement ? NotificationTypes.EventUpcoming : NotificationTypes.ReminderDue;
    const modifications = await DbEventModification.find({ event: event._id });
    let searchFrom = event.type === EventTypes.Arrangement ? now : event.start_at;
    if (event.type !== EventTypes.Arrangement) {
      for (const modification of modifications) {
        if (modification.start_at && modification.start_at < searchFrom) searchFrom = modification.start_at;
      }
    }
    const occurrences = expandOccurrences(event, searchFrom, horizon, modifications, timezone);
    const notifiedKeys = new Set(await DbNotification.distinct('key', { ref: event._id, type }));
    const nextOccurrence = occurrences.find(occurrence => {
      const key = `${type}:${event._id}:${occurrence.occurrence_start_at.toISOString()}`;
      const isDue = event.type === EventTypes.Reminder
        ? (event.anchor === ReminderAnchors.Absolute || event.anchor == null) && occurrence.start_at <= now
        : event.type === EventTypes.Task
          ? !occurrence.is_done && occurrence.start_at <= now
          : event.type === EventTypes.Arrangement && occurrence.start_at > now;
      return isDue && !notifiedKeys.has(key);
    });
    if (!nextOccurrence) continue;

    const claimed = await DbEvent.findOneAndUpdate({
      _id: event._id,
      $or: [
        { notification_claimed_at: null },
        { notification_claimed_at: { $lte: claimCutoff } },
      ],
    }, { $set: { notification_claimed_at: now } }, { new: true });
    if (!claimed) continue;

    await createNotifications(type, { ...event.toObject(), ...nextOccurrence }, {
      key: `${type}:${event._id}:${nextOccurrence.occurrence_start_at.toISOString()}`,
      payload: { start_at: nextOccurrence.start_at, occurrence_start_at: nextOccurrence.occurrence_start_at },
    });
    await DbEvent.updateOne({ _id: event._id, notification_claimed_at: now }, {
      $set: { notified_at: nextOccurrence.occurrence_start_at, notification_claimed_at: null },
    });
  }
}

async function runRelativePass(calendarIds, timezoneByCalendar) {
  const now = new Date();
  const claimCutoff = new Date(now.getTime() - CLAIM_LIFETIME_MS);
  const availableClaim = { $or: [
    { notification_claimed_at: null },
    { notification_claimed_at: { $lte: claimCutoff } },
  ] };
  // notified_at is a terminal "fired once" flag for pinned/non-recurring reminders, but a reminder
  // tracking "all occurrences" of a recurring series (related_occurrence_start_at left null) never
  // sets it, so it must stay in this query forever to keep being reconsidered for future occurrences.
  const reminders = await DbEvent.find({
    calendar: { $in: calendarIds },
    type: EventTypes.Reminder,
    anchor: { $in: Object.values(ReminderAnchors).filter(anchor => anchor !== ReminderAnchors.Absolute) },
    $or: [{ notified_at: null }, { related_occurrence_start_at: null }],
    ...availableClaim,
  });

  for (const reminder of reminders) {
    let schedule;
    try {
      const timezone = timezoneByCalendar.get(String(reminder.calendar)) ?? 'UTC';
      schedule = await resolveReminder(reminder, reminder.calendar, timezone, { from: now });
    } catch (err) {
      if (err instanceof BadRequestError) {
        logger.warn({ err, reminderId: reminder._id }, 'Relative reminder could not be resolved; suppressing further retries');
        await DbEvent.updateOne({ _id: reminder._id, notified_at: null }, { $set: { notified_at: now } });
        continue;
      }
      throw err;
    }
    if (schedule.occurrence.is_cancelled) continue;
    if (schedule.start_at > now) {
      if (schedule.start_at.getTime() !== reminder.start_at.getTime()) {
        await DbEvent.updateOne({ _id: reminder._id, notified_at: null }, { $set: { start_at: schedule.start_at } });
      }
      continue;
    }

    const claimed = await DbEvent.findOneAndUpdate({
      _id: reminder._id, start_at: reminder.start_at, notified_at: null, ...availableClaim,
    }, { $set: { notification_claimed_at: now } }, { new: true });
    if (!claimed) continue;

    await createNotifications(NotificationTypes.ReminderDue, reminder, {
      key: `${NotificationTypes.ReminderDue}:${reminder._id}:${reminder.related_event}:${schedule.occurrence.occurrence_start_at.toISOString()}`,
      payload: { start_at: schedule.start_at, related_event: reminder.related_event, occurrence_start_at: schedule.occurrence.occurrence_start_at },
    });
    const update = { start_at: schedule.start_at, notification_claimed_at: null };
    if (!schedule.isSeries) update.notified_at = now;
    await DbEvent.updateOne({ _id: reminder._id, start_at: reminder.start_at, notification_claimed_at: now }, { $set: update });
  }
}

export async function startNotificationJob() {
  await DbNotification.init();
  let running = false;
  const tick = async () => {
    if (running) return;
    running = true;
    try {
      await runNotificationJob();
    } catch (err) {
      logger.error({ err }, 'Notification job failed');
    } finally {
      running = false;
    }
  };

  const timer = setInterval(tick, POLL_INTERVAL_MS);
  timer.unref();
  tick();
  return timer;
}
