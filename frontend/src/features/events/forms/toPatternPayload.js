import { RECURRENCE_FREQUENCIES, RECURRENCE_MODES } from '../events.constants.js'
import { REPEAT_PATTERN_MODES } from './repeat.constants.js'

const MONTHLY_PAYLOADS = {
  [REPEAT_PATTERN_MODES.dayOfMonth]: (pattern) => ({ mode: RECURRENCE_MODES.dayOfMonth, day_of_month: pattern.day }),
  [REPEAT_PATTERN_MODES.lastDay]: () => ({ mode: RECURRENCE_MODES.dayOfMonth, is_last_day_of_month: true }),
  [REPEAT_PATTERN_MODES.weekdayOrdinal]: (pattern) => ({
    mode: RECURRENCE_MODES.weekdayOrdinal,
    ordinal: pattern.ordinal,
    days_of_week: [pattern.seriesWeekday],
  }),
}

const YEARLY_PAYLOADS = {
  [REPEAT_PATTERN_MODES.date]: (pattern) => ({ mode: RECURRENCE_MODES.date, month: pattern.month, day_of_month: pattern.day }),
  [REPEAT_PATTERN_MODES.weekdayOrdinal]: (pattern) => ({
    mode: RECURRENCE_MODES.weekdayOrdinal,
    month: pattern.month,
    ordinal: pattern.ordinal,
    days_of_week: [pattern.seriesWeekday],
  }),
}

const PAYLOADS_BY_FREQUENCY = {
  [RECURRENCE_FREQUENCIES.monthly]: MONTHLY_PAYLOADS,
  [RECURRENCE_FREQUENCIES.yearly]: YEARLY_PAYLOADS,
}

export const toPatternPayload = (frequency, pattern) => PAYLOADS_BY_FREQUENCY[frequency][pattern.mode](pattern)
