import DbEvent, { Arrangement, Task, Reminder } from '../models/event.js';
import DbCategory from '../models/category.js';
import '../models/eventModification.js';
import '../models/invite.js';
import EventTypes from '../models/eventTypes.js';
import { eventCreateSchema } from '../validators/event-validator.js';
import { BadRequestError, ValidationError, NotFoundError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { notify } from '../services/notification.js';
import NotificationTypes from '../models/notificationTypes.js';

const eventModels = {
    [EventTypes.Arrangement]: Arrangement,
    [EventTypes.Task]: Task,
    [EventTypes.Reminder]: Reminder,
};

async function prepareEvent(body, calendar, event) {
    const fields = ['type', 'title', 'description', 'start_at', 'end_at', 'is_all_day', 'color', 'category', 'duration_minutes', 'is_done'];
    const data = event ? Object.fromEntries(fields.filter(field => event[field] !== undefined && event[field] !== null)
        .map(field => [field, event[field]])) : {};
    Object.assign(data, body);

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
    for (const field of ['start_at', 'end_at']) {
        if (input[field] instanceof Date) input[field] = input[field].toISOString();
    }
    if (input.category) input.category = input.category.toString();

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
        res.json(req.event);
    }

    static async getAll(req, res) {
        const { from, to, page, limit, type, category } = req.validatedQuery;
        const filter = {
            calendar: req.calendar._id,
            start_at: { $lt: to },
            $or: [
                { end_at: { $gt: from } },
                { end_at: null, start_at: { $gte: from } },
            ],
        };
        if (type !== undefined) filter.type = type;
        if (category !== undefined) filter.category = category;
        const [events, total] = await DbEvent.findAndCount(filter, null, {
            sort: { start_at: 1, _id: 1 },
            skip: (page - 1) * limit,
            limit,
        });
        res.json({ data: events, page, limit, total, total_pages: Math.ceil(total / limit) });
    }

    static async update(req, res) {
        const data = await prepareEvent(req.body, req.calendar, req.event);
        const changes = {};
        for (const field of ['start_at', 'end_at', 'is_all_day']) {
            const from = req.event[field];
            const to = data[field];
            if ((from instanceof Date ? from.getTime() : from) !== (to instanceof Date ? to.getTime() : to)) {
                changes[field] = { from, to };
            }
        }
        if (changes.start_at) {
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
        const event = await DbEvent.findOneAndDelete({ _id: req.event._id, calendar: req.calendar._id });
        if (!event) throw new NotFoundError(ERROR_MESSAGES.MISSING_EVENT);
        await notify(NotificationTypes.EventCancelled, event, { calendar: req.calendar, actor: req.user.id });
        res.status(204).end();
    }
}
