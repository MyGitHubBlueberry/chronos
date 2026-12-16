import { formatMonth } from '../recurrence/formatMonth.js'
import { formatMonthDay } from '../recurrence/formatMonthDay.js'
import { formatWeekday } from '../recurrence/formatWeekday.js'
import { REPEAT_ORDINAL_LABEL_KEYS, REPEAT_PATTERN_LABEL_KEYS } from './repeat.constants.js'

const labelPattern = (frequency, pattern, t) => ({
  ...pattern,
  label: t(REPEAT_PATTERN_LABEL_KEYS[frequency][pattern.mode], {
    day: pattern.day,
    date: formatMonthDay(pattern.month, pattern.day),
    month: formatMonth(pattern.month),
    ordinal: pattern.ordinal ? t(REPEAT_ORDINAL_LABEL_KEYS[pattern.ordinal]) : '',
    weekday: pattern.weekday === null ? '' : formatWeekday(pattern.weekday),
  }),
})

export const toRepeatPatternLabels = (patterns, t) =>
  Object.fromEntries(
    Object.entries(patterns).map(([frequency, items]) => [frequency, items.map((pattern) => labelPattern(frequency, pattern, t))]),
  )
