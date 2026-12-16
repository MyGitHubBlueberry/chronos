import { EVENT_FORM_FIELDS, REPEAT_CUSTOM, REPEAT_OPTIONS } from './eventForm.constants.js'
import { normalizeRepeatWeekdays } from './normalizeRepeatWeekdays.js'
import { readStartWeekday } from './readStartWeekday.js'
import { REPEAT_FREQUENCY_OPTIONS } from './repeat.constants.js'

const seedCustomFrequency = (values, value) =>
  value === REPEAT_CUSTOM && REPEAT_FREQUENCY_OPTIONS.includes(values.repeat)
    ? { ...values, repeat: value, repeatFrequency: values.repeat }
    : { ...values, repeat: value }

const CHANGE_HANDLERS = {
  [EVENT_FORM_FIELDS.repeat]: (values, value) => (REPEAT_OPTIONS.includes(value) ? seedCustomFrequency(values, value) : values),
  [EVENT_FORM_FIELDS.repeatWeekdays]: (values, value) => ({
    ...values,
    repeatWeekdays: normalizeRepeatWeekdays(value, readStartWeekday(values)),
  }),
}

export const applyRepeatChange = (values, field, value) =>
  CHANGE_HANDLERS[field]?.(values, value) ?? { ...values, [field]: value }
