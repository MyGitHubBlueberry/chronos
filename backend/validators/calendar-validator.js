import { z } from "zod";

import InviteTypes from "../models/inviteTypes.js";

const calendarCreateSchema = z.object({
  title: z.string().max(32).nonempty(),
  description: z.string().optional(),
  color: z.string().optional(),
});

const calendarUpdateSchema = z.object({
  title: z.string().max(32).nonempty().optional(),
  description: z.string().optional(),
  color: z.string().optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided.",
});

const memberPermissionsSchema = z.object({
  can_create_events: z.boolean().optional(),
  can_edit_events: z.boolean().optional(),
  can_delete_events: z.boolean().optional(),
  can_invite_users: z.boolean().optional(),
  can_manage_members: z.boolean().optional(),
  can_edit_calendar: z.boolean().optional(),
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided.",
});

const memberPreferencesSchema = z.object({
  color: z.string().optional(),
  is_hidden: z.boolean().optional(),
  is_muted: z.boolean().optional(),
  is_favorited: z.boolean().optional()
}).refine(data => Object.keys(data).length > 0, {
  message: "At least one field must be provided.",
});

const directInviteCreateSchema = z.object({
  type: z.literal(InviteTypes.DirectInvite),
  invited_email: z.string().email().optional(),
  invited_login: z.string().optional(),
  event: z.string().optional(),
}).refine(data => data.invited_email || data.invited_login, {
  message: "Either invited_email or invited_login must be provided.",
});

const joinLinkCreateSchema = z.object({
  type: z.literal(InviteTypes.JoinLink),
  expires_at: z.coerce.date(),
});

const inviteCreateSchema = z.discriminatedUnion('type', [directInviteCreateSchema, joinLinkCreateSchema]);

export {
  calendarCreateSchema,
  calendarUpdateSchema,
  memberPermissionsSchema,
  memberPreferencesSchema,
  inviteCreateSchema
};
