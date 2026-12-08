import { z } from 'zod';

const inviteParamsSchema = z.object({
    invite_id: z.string().regex(/^[a-f\d]{24}$/i, 'Invalid identifier format.'),
});

const inviteTokenSchema = z.strictObject({
    token: z.string().regex(/^[a-f\d]{64}$/i, 'Invalid invitation token.'),
});

export { inviteParamsSchema, inviteTokenSchema };
