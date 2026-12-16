import { REPEAT_PATTERN_MODES, REPEAT_PATTERN_ORDINAL_SEPARATOR } from './repeat.constants.js'
import { toOrdinalOptions } from './toOrdinalOptions.js'

const simplePattern = (anchor, mode) => ({
  value: mode,
  mode,
  ordinal: null,
  weekday: null,
  seriesWeekday: null,
  day: anchor.day,
  month: anchor.month,
})

const ordinalPattern = (anchor, ordinal) => ({
  value: `${REPEAT_PATTERN_MODES.weekdayOrdinal}${REPEAT_PATTERN_ORDINAL_SEPARATOR}${ordinal}`,
  mode: REPEAT_PATTERN_MODES.weekdayOrdinal,
  ordinal,
  weekday: anchor.formWeekday,
  seriesWeekday: anchor.weekday,
  day: anchor.day,
  month: anchor.month,
})

const ordinalPatterns = (anchor) => toOrdinalOptions(anchor.day, anchor.daysInMonth).map((ordinal) => ordinalPattern(anchor, ordinal))

export const toRepeatPatterns = (anchor) => ({
  monthly: [
    simplePattern(anchor, REPEAT_PATTERN_MODES.dayOfMonth),
    ...(anchor.day === anchor.daysInMonth ? [simplePattern(anchor, REPEAT_PATTERN_MODES.lastDay)] : []),
    ...ordinalPatterns(anchor),
  ],
  yearly: [simplePattern(anchor, REPEAT_PATTERN_MODES.date), ...ordinalPatterns(anchor)],
})
