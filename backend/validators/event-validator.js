import { z } from 'zod';
import EventTypes from '../models/eventTypes.js';
import RecurrenceFrequencies from '../models/recurrenceFrequencies.js';
import RecurrenceModes from '../models/recurrenceModes.js';
import RecurrenceEndModes from '../models/recurrenceEndModes.js';
import RecurrenceOrdinals from '../models/recurrenceOrdinals.js';
import RecurrenceEditScopes from '../models/recurrenceEditScopes.js';
import ReminderAnchors from '../models/reminderAnchors.js';
import ReminderOffsetUnits from '../models/reminderOffsetUnits.js';

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.');
const dateSchema = z.iso.datetime({ offset: true }).transform(value => new Date(value));
const commonFields = {
  title: z.string().trim().min(1).max(200),
  description: z.string().max(10000).optional(),
  start_at: dateSchema,
  end_at: dateSchema.nullable().optional(),
  is_all_day: z.boolean().optional(),
  color: z.string().regex(/^#[a-f\d]{6}$/i, 'Use a color in #RRGGBB format.').optional(),
  category: objectIdSchema.nullable().optional(),
};

const endSchema = z.object({
  mode: z.enum(Object.values(RecurrenceEndModes)).default(RecurrenceEndModes.Never),
  count: z.number().int().positive().optional(),
  until_at: dateSchema.optional(),
}).superRefine((data, ctx) => {
  if (data.mode === RecurrenceEndModes.Count && data.count === undefined) {
    ctx.addIssue({ code: 'custom', path: ['count'], message: 'count is required when mode is "count".' });
  }
  if (data.mode === RecurrenceEndModes.Until && data.until_at === undefined) {
    ctx.addIssue({ code: 'custom', path: ['until_at'], message: 'until_at is required when mode is "until".' });
  }
});

const recurrenceSchema = z.discriminatedUnion('frequency', [
  z.object({
    frequency: z.literal(RecurrenceFrequencies.Daily),
    interval: z.number().int().positive().default(1),
    end: endSchema,
  }),
  z.object({
    frequency: z.literal(RecurrenceFrequencies.Weekly),
    interval: z.number().int().positive().default(1),
    weekly: z.object({
      days_of_week: z.array(z.number().int().min(0).max(6)).nonempty(),
    }),
    end: endSchema,
  }),
  z.object({
    frequency: z.literal(RecurrenceFrequencies.Monthly),
    interval: z.number().int().positive().default(1),
    monthly: z.object({
      mode: z.enum([RecurrenceModes.DayOfMonth, RecurrenceModes.WeekdayOrdinal]),
      day_of_month: z.number().int().min(1).max(31).optional(),
      is_last_day_of_month: z.boolean().optional(),
      ordinal: z.enum(Object.values(RecurrenceOrdinals)).optional(),
      days_of_week: z.array(z.number().int().min(0).max(6)).optional(),
    }).superRefine((data, ctx) => {
      if (data.mode === RecurrenceModes.DayOfMonth && data.day_of_month === undefined && !data.is_last_day_of_month) {
        ctx.addIssue({ code: 'custom', path: ['day_of_month'], message: 'day_of_month or is_last_day_of_month is required.' });
      }
      if (data.mode === RecurrenceModes.WeekdayOrdinal && (!data.ordinal || !data.days_of_week?.length)) {
        ctx.addIssue({ code: 'custom', path: ['ordinal'], message: 'ordinal and days_of_week are required for weekday_ordinal mode.' });
      }
    }),
    end: endSchema,
  }),
  z.object({
    frequency: z.literal(RecurrenceFrequencies.Yearly),
    interval: z.number().int().positive().default(1),
    yearly: z.object({
      mode: z.enum([RecurrenceModes.Date, RecurrenceModes.WeekdayOrdinal]),
      month: z.number().int().min(1).max(12),
      day_of_month: z.number().int().min(1).max(31).optional(),
      ordinal: z.enum(Object.values(RecurrenceOrdinals)).optional(),
      days_of_week: z.array(z.number().int().min(0).max(6)).optional(),
    }).superRefine((data, ctx) => {
      if (data.mode === RecurrenceModes.Date && data.day_of_month === undefined) {
        ctx.addIssue({ code: 'custom', path: ['day_of_month'], message: 'day_of_month is required for date mode.' });
      }
      if (data.mode === RecurrenceModes.WeekdayOrdinal && (!data.ordinal || !data.days_of_week?.length)) {
        ctx.addIssue({ code: 'custom', path: ['ordinal'], message: 'ordinal and days_of_week are required for weekday_ordinal mode.' });
      }
    }),
    end: endSchema,
  }),
]);

const eventSchemas = {
  [EventTypes.Arrangement]: z.strictObject({
    ...commonFields,
    type: z.literal(EventTypes.Arrangement),
    duration_minutes: z.number().positive().max(527040).optional(),
    recurrence: recurrenceSchema.optional(),
  }),
  [EventTypes.Task]: z.strictObject({
    ...commonFields,
    type: z.literal(EventTypes.Task),
    is_done: z.boolean().optional(),
    recurrence: recurrenceSchema.optional(),
  }),
  [EventTypes.Reminder]: z.strictObject({
    ...commonFields,
    type: z.literal(EventTypes.Reminder),
    start_at: dateSchema.optional(),
    related_event: objectIdSchema.nullable().optional(),
    related_occurrence_start_at: dateSchema.nullable().optional(),
    occurrence_scope: z.enum(Object.values(RecurrenceEditScopes)).nullable().optional(),
    anchor: z.enum(Object.values(ReminderAnchors)).optional(),
    offset: z.number().int().min(0).max(527040).nullable().optional(),
    offset_unit: z.enum(Object.values(ReminderOffsetUnits)).nullable().optional(),
    recurrence: recurrenceSchema.optional(),
  }),
};

function validateDates(data, ctx) {
  if (data.end_at && data.start_at && data.end_at <= data.start_at) {
    ctx.addIssue({ code: 'custom', path: ['end_at'], message: 'End must be after start.' });
  }
  if (data.is_all_day) {
    for (const field of ['start_at', 'end_at']) {
      if (data[field] instanceof Date && data[field].getTime() % 86400000 !== 0) {
        ctx.addIssue({ code: 'custom', path: [field], message: 'All-day dates must be at midnight UTC.' });
      }
    }
  }
}

const eventCreateSchema = z.discriminatedUnion('type', Object.values(eventSchemas)).superRefine((data, ctx) => {
  validateDates(data, ctx);
  if (data.type !== EventTypes.Reminder) return;
  if (!data.anchor || data.anchor === ReminderAnchors.Absolute) {
    if (!data.start_at) ctx.addIssue({ code: 'custom', path: ['start_at'], message: 'start_at is required.' });
    return;
  }
  for (const field of ['related_event', 'offset', 'offset_unit']) {
    if (data[field] == null) ctx.addIssue({ code: 'custom', path: [field], message: 'Required for relative reminders.' });
  }
  if (data.occurrence_scope === RecurrenceEditScopes.ThisAndFuture && data.related_occurrence_start_at == null) {
    ctx.addIssue({ code: 'custom', path: ['related_occurrence_start_at'], message: 'Required for the "this and following" scope.' });
  }
  if (data.recurrence || data.is_all_day) {
    ctx.addIssue({ code: 'custom', path: ['anchor'], message: 'Relative reminders target one occurrence and cannot be recurring or all-day.' });
  }
});
const eventUpdateSchemas = Object.fromEntries(Object.entries(eventSchemas).map(([type, schema]) => [
  type,
  schema.omit({ type: true }).partial().refine(data => Object.keys(data).length > 0, {
    message: 'At least one field must be provided.',
  }).superRefine(validateDates),
]));

const calendarParamsSchema = z.object({ id: objectIdSchema });
const eventParamsSchema = calendarParamsSchema.extend({ event_id: objectIdSchema });
const eventAttendeeParamsSchema = eventParamsSchema.extend({ user_id: objectIdSchema });
const occurrenceQuerySchema = z.strictObject({ occurrence_start_at: dateSchema.optional() });
const occurrenceScopeQuerySchema = z.strictObject({
  occurrence_start_at: dateSchema.optional(),
  scope: z.enum(Object.values(RecurrenceEditScopes)).default(RecurrenceEditScopes.All),
}).superRefine((data, ctx) => {
  if (data.scope !== RecurrenceEditScopes.All && !data.occurrence_start_at) {
    ctx.addIssue({ code: 'custom', path: ['occurrence_start_at'], message: 'occurrence_start_at is required for this scope.' });
  }
});
const eventQuerySchema = z.strictObject({
  from: dateSchema,
  to: dateSchema,
  type: z.enum(Object.values(EventTypes)).optional(),
  category: objectIdSchema.optional(),
  page: z.coerce.number().int().min(1).max(1000000).default(1),
  limit: z.coerce.number().int().min(1).max(100).default(100),
}).superRefine((data, ctx) => {
  if (data.to <= data.from || data.to - data.from > 366 * 86400000) {
    ctx.addIssue({ code: 'custom', path: ['to'], message: 'Use a positive date range of at most 366 days.' });
  }
});

export {
  dateSchema,
  eventCreateSchema,
  eventUpdateSchemas,
  calendarParamsSchema,
  eventParamsSchema,
  eventAttendeeParamsSchema,
  eventQuerySchema,
  occurrenceQuerySchema,
  occurrenceScopeQuerySchema,
};
