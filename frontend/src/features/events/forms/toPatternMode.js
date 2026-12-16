import { RECURRENCE_MODES } from '../events.constants.js'
import { REPEAT_PATTERN_MODES, REPEAT_PATTERN_ORDINAL_SEPARATOR } from './repeat.constants.js'

export const toPatternMode = (pattern, fallback) => {
  if (!pattern?.mode) return fallback
  if (pattern.mode === RECURRENCE_MODES.weekdayOrdinal) {
    return `${REPEAT_PATTERN_MODES.weekdayOrdinal}${REPEAT_PATTERN_ORDINAL_SEPARATOR}${pattern.ordinal}`
  }

  return pattern.is_last_day_of_month ? REPEAT_PATTERN_MODES.lastDay : pattern.mode
}
