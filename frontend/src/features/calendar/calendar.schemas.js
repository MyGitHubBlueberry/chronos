import { z } from 'zod'
import {
  CALENDAR_COLORS,
  CALENDAR_FIELD_ERROR_KEYS,
  CALENDAR_TITLE_MAX_LENGTH,
  NEW_CALENDAR_FIELDS,
} from './calendar.constants.js'

const calendarColorValues = CALENDAR_COLORS.map(({ value }) => value)

export const newCalendarSchema = z.object({
  [NEW_CALENDAR_FIELDS.title]: z
    .string({ error: CALENDAR_FIELD_ERROR_KEYS.titleRequired })
    .trim()
    .min(1, CALENDAR_FIELD_ERROR_KEYS.titleRequired)
    .max(CALENDAR_TITLE_MAX_LENGTH, CALENDAR_FIELD_ERROR_KEYS.titleTooLong),
  [NEW_CALENDAR_FIELDS.description]: z.string().trim().catch(''),
  [NEW_CALENDAR_FIELDS.color]: z.enum(calendarColorValues, { error: CALENDAR_FIELD_ERROR_KEYS.colorInvalid }),
})
