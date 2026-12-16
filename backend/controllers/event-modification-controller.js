import DbEventModification from '../models/eventModification.js';
import DbCategory from '../models/category.js';
import { BadRequestError, ConflictError } from '../utils/error.js';
import { ERROR_MESSAGES } from '../utils/error-messages.js';
import { resolveOccurrence, applyModification, resolveCalendarTimezone } from '../services/recurrence.js';
import { notify } from '../services/notification.js';
import NotificationTypes from '../models/notificationTypes.js';
import { expireOccurrenceInvites } from '../services/occurrence-attendance.js';

async function prepareModification(body, event, calendar, modification) {
  const occurrenceStartAt = modification?.occurrence_start_at ?? body.occurrence_start_at;
  const occurrence = resolveOccurrence(event, occurrenceStartAt, await resolveCalendarTimezone(calendar));
  if (!occurrence) throw new BadRequestError('The date is not an occurrence of this event.');

  const current = applyModification(occurrence, modification);
  const updated = applyModification(current, body);
  if (updated.end_at && updated.end_at <= updated.start_at) {
    throw new BadRequestError('End must be after start.');
  }
  if (event.is_all_day && [updated.start_at, updated.end_at].some(date => date && date.getTime() % 86400000 !== 0)) {
    throw new BadRequestError('All-day dates must be at midnight UTC.');
  }
  if (updated.category && !await DbCategory.exists({ _id: updated.category, calendar: calendar._id })) {
    throw new BadRequestError('Category does not belong to the calendar.');
  }
  return updated;
}

function resolvePersistedPatch(body, existing, updated) {
  const patch = { ...body };
  if (body.start_at !== undefined && body.end_at === undefined && existing?.end_at) {
    patch.end_at = updated.end_at;
  }
  return patch;
}

async function notifyModification(req, modification) {
  if (modification.is_cancelled) await expireOccurrenceInvites(req.event._id, modification.occurrence_start_at);
  const occurrence = resolveOccurrence(req.event, modification.occurrence_start_at, await resolveCalendarTimezone(req.calendar));
  const source = { ...req.event.toObject(), ...applyModification(occurrence, modification) };
  await notify(modification.is_cancelled ? NotificationTypes.EventCancelled : NotificationTypes.EventUpdated, source, {
    calendar: req.calendar,
    actor: req.user.id,
    payload: { occurrence_start_at: modification.occurrence_start_at, is_all_day: Boolean(req.event.is_all_day) },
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
    const filter = {
      event: req.event._id,
      ...(req.occurrenceDates && { occurrence_start_at: { $in: req.occurrenceDates } }),
    };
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
    const updated = await prepareModification(req.body, req.event, req.calendar, req.modification);
    Object.assign(req.modification, resolvePersistedPatch(req.body, req.modification, updated));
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
    const updated = await prepareModification({ ...req.body, occurrence_start_at: filter.occurrence_start_at }, req.event, req.calendar, existing);
    const patch = resolvePersistedPatch(req.body, existing, updated);
    try {
      const modification = await DbEventModification.findOneAndUpdate(filter, { $set: patch }, { new: true, upsert: true });
      await notifyModification(req, modification);
      if (req.method === 'DELETE') return res.status(204).end();
      res.json(modification);
    } catch (err) {
      if (err.code === 11000) throw new ConflictError(ERROR_MESSAGES.MODIFICATION_EXISTS);
      throw err;
    }
  }
}
