import { z } from 'zod';
import { eventParamsSchema } from './event-validator.js';

const dateSchema = z.iso.datetime({ offset: true }).transform(value => new Date(value));
const fields = {
  title: z.string().trim().min(1).max(200).optional(),
  description: z.string().max(10000).optional(),
  start_at: dateSchema.optional(),
  end_at: dateSchema.nullable().optional(),
  color: z.string().regex(/^#[a-f\d]{6}$/i, 'Use a color in #RRGGBB format.').optional(),
  category: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.').nullable().optional(),
  is_cancelled: z.boolean().optional(),
  is_done: z.boolean().optional(),
};

const modificationCreateSchema = z.strictObject({ occurrence_start_at: dateSchema, ...fields })
  .refine(data => Object.keys(data).length > 1, { message: 'At least one override must be provided.' });
const modificationUpdateSchema = z.strictObject(fields)
  .refine(data => Object.keys(data).length > 0, { message: 'At least one field must be provided.' });
const modificationParamsSchema = eventParamsSchema.extend({
  modification_id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.'),
});

export { modificationCreateSchema, modificationUpdateSchema, modificationParamsSchema };
