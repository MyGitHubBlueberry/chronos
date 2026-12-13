import DbEvent from '../models/event.js';
import DbNotification from '../models/notification.js';
import { DbCalendar } from '../models/calendar.js';
import EventTypes from '../models/eventTypes.js';
import NotificationTypes from '../models/notificationTypes.js';
import { createNotifications } from './notification.js';
import logger from '../utils/logger.js';

const POLL_INTERVAL_MS = 60000;
const CLAIM_LIFETIME_MS = 5 * 60000;
const UPCOMING_INTERVAL_MS = 15 * 60000;

export async function runNotificationJob() {
    const calendars = await DbCalendar.find({ is_archived: false, is_holiday: false }, '_id');
    if (!calendars.length) return;

    for (let i = 0; i < 100; i++) {
        const now = new Date();
        const event = await DbEvent.findOneAndUpdate({
            calendar: { $in: calendars.map(calendar => calendar._id) },
            notified_at: null,
            $and: [
                { $or: [
                    { notification_claimed_at: null },
                    { notification_claimed_at: { $lte: new Date(now.getTime() - CLAIM_LIFETIME_MS) } },
                ] },
                { $or: [
                    { type: EventTypes.Reminder, anchor: { $in: ['absolute', null] }, start_at: { $lte: now } },
                    { type: EventTypes.Task, is_done: false, start_at: { $lte: now } },
                    { type: EventTypes.Arrangement, start_at: { $gt: now, $lte: new Date(now.getTime() + UPCOMING_INTERVAL_MS) } },
                ] },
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
