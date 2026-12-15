import { z } from 'zod'
import { CALENDAR_TITLE_MAX_LENGTH, EMAIL_RECIPIENT_MARKER } from './calendarSettings.constants.js'
import {
  CALENDAR_FORM_FIELDS,
  CATEGORY_FORM_FIELDS,
  CATEGORY_TITLE_MAX_LENGTH,
  FIELD_ERROR_KEYS,
  INVITE_EMAIL_MAX_LENGTH,
  INVITE_FORM_FIELDS,
  INVITE_LOGIN_MAX_LENGTH,
  INVITE_LOGIN_MIN_LENGTH,
} from './calendarSettingsView.constants.js'
import { endOfLocalDay } from './forms/endOfLocalDay.js'

const titleSchema = (maxLength) =>
  z
    .string({ error: FIELD_ERROR_KEYS.titleRequired })
    .trim()
    .min(1, FIELD_ERROR_KEYS.titleRequired)
    .max(maxLength, FIELD_ERROR_KEYS.titleTooLong)

export const calendarFormSchema = z.object({
  [CALENDAR_FORM_FIELDS.title]: titleSchema(CALENDAR_TITLE_MAX_LENGTH),
  [CALENDAR_FORM_FIELDS.description]: z.string().trim().catch(''),
  [CALENDAR_FORM_FIELDS.color]: z.string().nullable().catch(null),
})

export const categoryFormSchema = z.object({
  [CATEGORY_FORM_FIELDS.title]: titleSchema(CATEGORY_TITLE_MAX_LENGTH),
  [CATEGORY_FORM_FIELDS.color]: z.string({ error: FIELD_ERROR_KEYS.colorRequired }).min(1, FIELD_ERROR_KEYS.colorRequired),
})

const emailSchema = z.email().max(INVITE_EMAIL_MAX_LENGTH)

const isValidLogin = (value) => value.length >= INVITE_LOGIN_MIN_LENGTH && value.length <= INVITE_LOGIN_MAX_LENGTH

export const directInviteSchema = z.object({
  [INVITE_FORM_FIELDS.recipient]: z
    .string({ error: FIELD_ERROR_KEYS.recipientRequired })
    .trim()
    .min(1, FIELD_ERROR_KEYS.recipientRequired)
    .superRefine((value, context) => {
      const isEmail = value.includes(EMAIL_RECIPIENT_MARKER)
      const isValid = isEmail ? emailSchema.safeParse(value).success : isValidLogin(value)

      if (!isValid) {
        context.addIssue({ code: 'custom', message: isEmail ? FIELD_ERROR_KEYS.emailInvalid : FIELD_ERROR_KEYS.loginInvalid })
      }
    }),
})

export const joinLinkSchema = z.object({
  [INVITE_FORM_FIELDS.expiresOn]: z
    .string({ error: FIELD_ERROR_KEYS.expiryRequired })
    .min(1, FIELD_ERROR_KEYS.expiryRequired)
    .refine((value) => endOfLocalDay(value) !== null, FIELD_ERROR_KEYS.expiryRequired)
    .refine((value) => (endOfLocalDay(value)?.getTime() ?? 0) > Date.now(), FIELD_ERROR_KEYS.expiryInPast)
    .transform((value) => endOfLocalDay(value)),
})
