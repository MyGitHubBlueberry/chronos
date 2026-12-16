import { parseDayKey } from '../dates/parseDayKey.js'
import { RECURRENCE_END_MODES } from '../events.constants.js'
import { EVENT_FORM_FIELDS, REPEAT_CUSTOM, REPEAT_NONE } from './eventForm.constants.js'
import { parseWholeNumber } from './parseWholeNumber.js'
import { REPEAT_COUNT_LIMITS, REPEAT_ERROR_KEYS, REPEAT_INTERVAL_LIMITS } from './repeat.constants.js'

const isWithin = (value, { min, max }) => value !== null && value >= min && value <= max

const findIntervalError = (values) =>
  values.repeat === REPEAT_CUSTOM && !isWithin(parseWholeNumber(values.repeatInterval), REPEAT_INTERVAL_LIMITS)
    ? { [EVENT_FORM_FIELDS.repeatInterval]: REPEAT_ERROR_KEYS.intervalInvalid }
    : {}

const findUntilError = (values) => {
  if (!parseDayKey(values.repeatUntil)) return { [EVENT_FORM_FIELDS.repeatUntil]: REPEAT_ERROR_KEYS.untilRequired }

  return parseDayKey(values.startDate) && values.repeatUntil < values.startDate
    ? { [EVENT_FORM_FIELDS.repeatUntil]: REPEAT_ERROR_KEYS.untilBeforeStart }
    : {}
}

const findCountError = (values) =>
  isWithin(parseWholeNumber(values.repeatCount), REPEAT_COUNT_LIMITS)
    ? {}
    : { [EVENT_FORM_FIELDS.repeatCount]: REPEAT_ERROR_KEYS.countInvalid }

const END_CHECKS = {
  [RECURRENCE_END_MODES.never]: () => ({}),
  [RECURRENCE_END_MODES.until]: findUntilError,
  [RECURRENCE_END_MODES.count]: findCountError,
}

export const findRepeatErrors = (values) =>
  values.repeat === REPEAT_NONE ? {} : { ...findIntervalError(values), ...END_CHECKS[values.repeatEnd](values) }
