import { z } from "zod";

import InviteTypes from "../models/inviteTypes.js";
import CalendarPermissions from "../models/calendarPermissions.js";
import { dateSchema } from "./event-validator.js";

const calendarQuerySchema = z.object({
  is_archived: z.enum(['true', 'false']).transform(value => value === 'true').optional(),
  search: z.string().trim().min(1).max(64).optional(),
});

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
  [CalendarPermissions.CanCreateEvents]: z.boolean().optional(),
  [CalendarPermissions.CanEditEvents]: z.boolean().optional(),
  [CalendarPermissions.CanDeleteEvents]: z.boolean().optional(),
  [CalendarPermissions.CanInviteUsers]: z.boolean().optional(),
  [CalendarPermissions.CanManageMembers]: z.boolean().optional(),
  [CalendarPermissions.CanEditCalendar]: z.boolean().optional(),
  [CalendarPermissions.CanManageCategories]: z.boolean().optional(),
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
  invited_email: z.string().trim().email().max(254).optional(),
  invited_login: z.string().trim().min(3).max(32).optional(),
  event: z.string().regex(/^[a-f\d]{24}$/i).optional(),
  occurrence_start_at: dateSchema.optional(),
}).refine(data => Boolean(data.invited_email) !== Boolean(data.invited_login), {
  message: "Provide either invited_email or invited_login.",
}).refine(data => !data.occurrence_start_at || data.event, {
  path: ['occurrence_start_at'],
  message: "occurrence_start_at requires event.",
});

const joinLinkCreateSchema = z.object({
  type: z.literal(InviteTypes.JoinLink),
  expires_at: z.coerce.date(),
}).refine(data => data.expires_at > new Date(), {
  path: ['expires_at'],
  message: "expires_at must be in the future.",
});

const inviteCreateSchema = z.discriminatedUnion('type', [directInviteCreateSchema, joinLinkCreateSchema]);

export {
  calendarQuerySchema,
  calendarCreateSchema,
  calendarUpdateSchema,
  memberPermissionsSchema,
  memberPreferencesSchema,
  inviteCreateSchema
};
