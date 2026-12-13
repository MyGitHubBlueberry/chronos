import { z } from 'zod';

const objectIdSchema = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.');

const notificationQuerySchema = z.object({
    calendar: objectIdSchema.optional(),
    is_read: z.enum(['true', 'false']).transform(value => value === 'true').optional(),
});

const notificationParamsSchema = z.object({ id: objectIdSchema });

export { notificationQuerySchema, notificationParamsSchema };
