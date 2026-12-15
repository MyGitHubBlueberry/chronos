import DbEventModification from '../models/eventModification.js';
import DbCategory from '../models/category.js';
import { BadRequestError, ConflictError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { resolveOccurrence, applyModification, resolveCalendarTimezone } from '../services/recurrence.js';
import { notify } from '../services/notification.js';
import NotificationTypes from '../models/notificationTypes.js';

async function prepareModification(body, event, calendar, modification) {
  const data = { ...modification?.toObject(), ...body };
  const occurrence = resolveOccurrence(event, data.occurrence_start_at, await resolveCalendarTimezone(calendar));
  if (!occurrence) throw new BadRequestError('The date is not an occurrence of this event.');

  const updated = applyModification(occurrence, data);
  if (updated.end_at && updated.end_at <= updated.start_at) {
    throw new BadRequestError('End must be after start.');
  }
  if (event.is_all_day && [updated.start_at, updated.end_at].some(date => date && date.getTime() % 86400000 !== 0)) {
    throw new BadRequestError('All-day dates must be at midnight UTC.');
  }
  if (data.category && !await DbCategory.exists({ _id: data.category, calendar: calendar._id })) {
    throw new BadRequestError('Category does not belong to the calendar.');
  }
  return updated;
}

async function notifyModification(req, modification) {
  const occurrence = resolveOccurrence(req.event, modification.occurrence_start_at, await resolveCalendarTimezone(req.calendar));
  const source = { ...req.event.toObject(), ...applyModification(occurrence, modification) };
  await notify(modification.is_cancelled ? NotificationTypes.EventCancelled : NotificationTypes.EventUpdated, source, {
    calendar: req.calendar,
    actor: req.user.id,
    payload: { occurrence_start_at: modification.occurrence_start_at },
  });
}

export default class EventModificationController {
  static async create(req, res) {
    await prepareModification(req.body, req.event, req.calendar);
    try {
      const modification = await DbEventModification.create({ ...req.body, event: req.event._id });
      await notifyModification(req, modification);
      res.status(201).json(modification);
    } catch (err) {
      if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.MODIFICATION_EXISTS);
      throw err;
    }
  }

  static async getAll(req, res) {
    const { page, limit, skip } = req.pagination;
    const filter = { event: req.event._id };
    const [data, total] = await DbEventModification.findAndCount(filter, null, {
      sort: { occurrence_start_at: 1 },
      skip,
      limit,
    });
    res.json({ data, page, limit, total, total_pages: Math.ceil(total / limit) });
  }

  static async get(req, res) {
    res.json(req.modification);
  }

  static async update(req, res) {
    await prepareModification(req.body, req.event, req.calendar, req.modification);
    Object.assign(req.modification, req.body);
    await req.modification.save();
    await notifyModification(req, req.modification);
    res.json(req.modification);
  }

  static async delete(req, res) {
    await DbEventModification.findOneAndDelete({ _id: req.modification._id, event: req.event._id });
    if (resolveOccurrence(req.event, req.modification.occurrence_start_at, await resolveCalendarTimezone(req.calendar))) {
      await notifyModification(req, { occurrence_start_at: req.modification.occurrence_start_at });
    }
    res.status(204).end();
  }

  static async updateOccurrence(req, res) {
    const filter = { event: req.event._id, occurrence_start_at: req.validatedQuery.occurrence_start_at };
    const existing = await DbEventModification.findOne(filter);
    await prepareModification({ ...req.body, occurrence_start_at: filter.occurrence_start_at }, req.event, req.calendar, existing);
    try {
      const modification = await DbEventModification.findOneAndUpdate(filter, { $set: req.body }, { new: true, upsert: true });
      await notifyModification(req, modification);
      if (req.method === 'DELETE') return res.status(204).end();
      res.json(modification);
    } catch (err) {
      if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.MODIFICATION_EXISTS);
      throw err;
    }
  }
}
