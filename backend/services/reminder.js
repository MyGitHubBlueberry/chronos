import DbEvent from '../models/event.js';
import DbEventModification from '../models/eventModification.js';
import EventTypes from '../models/eventTypes.js';
import RecurrenceEditScopes from '../models/recurrenceEditScopes.js';
import ReminderAnchors from '../models/reminderAnchors.js';
import ReminderOffsetUnits from '../models/reminderOffsetUnits.js';
import { BadRequestError } from '../utils/error.js';
import { resolveOccurrence, applyModification, expandOccurrences } from './recurrence.js';

const offsetUnits = {
  [ReminderOffsetUnits.Minutes]: 60000,
  [ReminderOffsetUnits.Hours]: 3600000,
  [ReminderOffsetUnits.Days]: 86400000,
};

export function offsetToMs(offset, offsetUnit) {
  return offset * offsetUnits[offsetUnit];
}

export function resolveReminderScope(reminder) {
  return reminder.occurrence_scope
    ?? (reminder.related_occurrence_start_at ? RecurrenceEditScopes.This : RecurrenceEditScopes.All);
}

export async function resolveReminder(reminder, calendar, timezone = 'UTC', { from } = {}) {
  if (!Number.isInteger(reminder.offset) || reminder.offset < 0 || !offsetUnits[reminder.offset_unit]) {
    throw new BadRequestError('A relative reminder requires an offset and offset_unit.');
  }
  const event = await DbEvent.findOne({ _id: reminder.related_event, calendar });
  if (!event || event.type === EventTypes.Reminder) {
    throw new BadRequestError('Related event must be an arrangement or task in the same calendar.');
  }

  const scope = resolveReminderScope(reminder);
  const isSeries = scope !== RecurrenceEditScopes.This && Boolean(event.recurrence);
  let original = reminder.related_occurrence_start_at ?? (!event.recurrence ? event.start_at : null);

  if (isSeries) {
    const now = from ?? new Date();
    const anchor = scope === RecurrenceEditScopes.ThisAndFuture ? reminder.related_occurrence_start_at : null;
    const searchFrom = anchor && anchor > now ? anchor : now;
    const horizon = new Date(searchFrom.getTime() + 366 * 86400000);
    const modifications = await DbEventModification.find({ event: event._id });
    const [next] = expandOccurrences(event, searchFrom, horizon, modifications, timezone);
    if (!next) throw new BadRequestError('No upcoming occurrence found for this series.');
    original = next.occurrence_start_at;
  }

  if (!original) throw new BadRequestError('related_occurrence_start_at is required for recurring events.');
  const occurrence = event.recurrence ? resolveOccurrence(event, original, timezone)
    : original.getTime() === event.start_at.getTime() ? { occurrence_start_at: original, start_at: event.start_at, end_at: event.end_at } : null;
  if (!occurrence) throw new BadRequestError('The related occurrence does not exist.');

  const modification = await DbEventModification.findOne({ event: event._id, occurrence_start_at: original });
  const updated = applyModification(occurrence, modification);
  const fromEnd = [ReminderAnchors.BeforeEnd, ReminderAnchors.AfterEnd].includes(reminder.anchor);
  const date = fromEnd ? updated.end_at : updated.start_at;
  if (!date) throw new BadRequestError('The related occurrence has no end date.');

  const before = [ReminderAnchors.BeforeStart, ReminderAnchors.BeforeEnd].includes(reminder.anchor);
  const start_at = new Date(date.getTime() + (before ? -offsetToMs(reminder.offset, reminder.offset_unit) : offsetToMs(reminder.offset, reminder.offset_unit)));
  if (!Number.isFinite(start_at.getTime())) throw new BadRequestError('Invalid reminder offset.');
  return { start_at, occurrence: updated, isSeries };
}
