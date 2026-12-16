import { z } from 'zod'
import { combineDayAndTime } from '../dates/combineDayAndTime.js'
import { MS_PER_DAY, TIME_KEY_PATTERN } from '../dates/dates.constants.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { EVENT_TYPE_VALUES, EVENT_TYPES } from '../events.constants.js'
import {
  EVENT_COLOR_PATTERN,
  EVENT_DESCRIPTION_MAX_LENGTH,
  EVENT_FORM_ERROR_KEYS,
  EVENT_FORM_FIELDS,
  EVENT_SCOPE_OPTIONS,
  EVENT_TITLE_MAX_LENGTH,
  MAX_EVENT_DURATION_DAYS,
  REPEAT_OPTIONS,
} from './eventForm.constants.js'
import { REPEAT_END_OPTIONS, REPEAT_FREQUENCY_OPTIONS } from './repeat.constants.js'
import { readFormDates } from './readFormDates.js'

const addIssue = (context, field, message) => context.addIssue({ code: 'custom', path: [field], message })

const checkDay = (context, value, field) => {
  if (!parseDayKey(value)) addIssue(context, field, EVENT_FORM_ERROR_KEYS.dateRequired)
}

const checkTime = (context, dayKey, value, field) => {
  if (!TIME_KEY_PATTERN.test(value)) {
    addIssue(context, field, EVENT_FORM_ERROR_KEYS.timeRequired)
  } else if (parseDayKey(dayKey) && !combineDayAndTime(dayKey, value)) {
    addIssue(context, field, EVENT_FORM_ERROR_KEYS.timeSkipped)
  }
}

const checkDates = (values, context) => {
  checkDay(context, values.startDate, EVENT_FORM_FIELDS.startDate)
  if (!values.isAllDay) checkTime(context, values.startDate, values.startTime, EVENT_FORM_FIELDS.startTime)

  if (values.type !== EVENT_TYPES.arrangement) return

  checkDay(context, values.endDate, EVENT_FORM_FIELDS.endDate)
  if (!values.isAllDay) checkTime(context, values.endDate, values.endTime, EVENT_FORM_FIELDS.endTime)

  const { start, end } = readFormDates(values)

  if (!start || !end) return

  if (end <= start) {
    const field = values.isAllDay || values.endDate < values.startDate ? EVENT_FORM_FIELDS.endDate : EVENT_FORM_FIELDS.endTime

    addIssue(context, field, EVENT_FORM_ERROR_KEYS.endBeforeStart)
  } else if (end - start > MAX_EVENT_DURATION_DAYS * MS_PER_DAY) {
    addIssue(context, EVENT_FORM_FIELDS.endDate, EVENT_FORM_ERROR_KEYS.tooLong)
  }
}

export const eventFormSchema = z
  .object({
    [EVENT_FORM_FIELDS.type]: z.enum(EVENT_TYPE_VALUES),
    [EVENT_FORM_FIELDS.title]: z
      .string()
      .trim()
      .min(1, EVENT_FORM_ERROR_KEYS.titleRequired)
      .max(EVENT_TITLE_MAX_LENGTH, EVENT_FORM_ERROR_KEYS.titleTooLong),
    [EVENT_FORM_FIELDS.scope]: z.enum(EVENT_SCOPE_OPTIONS).nullable(),
    [EVENT_FORM_FIELDS.isAllDay]: z.boolean(),
    [EVENT_FORM_FIELDS.startDate]: z.string(),
    [EVENT_FORM_FIELDS.startTime]: z.string(),
    [EVENT_FORM_FIELDS.endDate]: z.string(),
    [EVENT_FORM_FIELDS.endTime]: z.string(),
    [EVENT_FORM_FIELDS.repeat]: z.enum(REPEAT_OPTIONS),
    [EVENT_FORM_FIELDS.repeatFrequency]: z.enum(REPEAT_FREQUENCY_OPTIONS),
    [EVENT_FORM_FIELDS.repeatInterval]: z.string(),
    [EVENT_FORM_FIELDS.repeatWeekdays]: z.array(z.int().min(0).max(6)),
    [EVENT_FORM_FIELDS.repeatMonthlyMode]: z.string(),
    [EVENT_FORM_FIELDS.repeatYearlyMode]: z.string(),
    [EVENT_FORM_FIELDS.repeatEnd]: z.enum(REPEAT_END_OPTIONS),
    [EVENT_FORM_FIELDS.repeatUntil]: z.string(),
    [EVENT_FORM_FIELDS.repeatCount]: z.string(),
    [EVENT_FORM_FIELDS.categoryId]: z.string().nullable(),
    [EVENT_FORM_FIELDS.color]: z.string().regex(EVENT_COLOR_PATTERN, EVENT_FORM_ERROR_KEYS.colorInvalid).nullable(),
    [EVENT_FORM_FIELDS.description]: z.string().max(EVENT_DESCRIPTION_MAX_LENGTH, EVENT_FORM_ERROR_KEYS.descriptionTooLong),
  })
  .superRefine(checkDates)
