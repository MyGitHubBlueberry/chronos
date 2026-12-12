import { z } from 'zod';
import EventTypes from '../models/eventTypes.js';

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.');
const dateSchema = z.iso.datetime({ offset: true }).transform(value => new Date(value));
const commonFields = {
    title: z.string().trim().min(1).max(200),
    description: z.string().max(10000).optional(),
    start_at: dateSchema,
    end_at: dateSchema.optional(),
    is_all_day: z.boolean().optional(),
    color: z.string().regex(/^#[a-f\d]{6}$/i, 'Use a color in #RRGGBB format.').optional(),
    category: objectIdSchema.nullable().optional(),
};

const eventSchemas = {
    [EventTypes.Arrangement]: z.strictObject({
        ...commonFields,
        type: z.literal(EventTypes.Arrangement),
        duration_minutes: z.number().positive().max(527040).optional(),
    }),
    [EventTypes.Task]: z.strictObject({
        ...commonFields,
        type: z.literal(EventTypes.Task),
        is_done: z.boolean().optional(),
    }),
    [EventTypes.Reminder]: z.strictObject({
        ...commonFields,
        type: z.literal(EventTypes.Reminder),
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

const eventCreateSchema = z.discriminatedUnion('type', Object.values(eventSchemas)).superRefine(validateDates);
const eventUpdateSchemas = Object.fromEntries(Object.entries(eventSchemas).map(([type, schema]) => [
    type,
    schema.omit({ type: true }).partial().refine(data => Object.keys(data).length > 0, {
        message: 'At least one field must be provided.',
    }).superRefine(validateDates),
]));

const calendarParamsSchema = z.object({ id: objectIdSchema });
const eventParamsSchema = calendarParamsSchema.extend({ event_id: objectIdSchema });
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

export { eventCreateSchema, eventUpdateSchemas, calendarParamsSchema, eventParamsSchema, eventQuerySchema };
