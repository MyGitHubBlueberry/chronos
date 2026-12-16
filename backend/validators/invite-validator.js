import { z } from 'zod';
import InviteStatuses from '../models/inviteStatuses.js';

const inviteQuerySchema = z.object({
    status: z.enum(Object.values(InviteStatuses)).optional(),
    event: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.').optional(),
});

const inviteParamsSchema = z.object({
    invite_id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.'),
});

const inviteTokenSchema = z.strictObject({
    token: z.string().regex(/^[a-f\d]{64}$/i, 'Invalid invitation token.'),
});

export { inviteParamsSchema, inviteTokenSchema, inviteQuerySchema };
