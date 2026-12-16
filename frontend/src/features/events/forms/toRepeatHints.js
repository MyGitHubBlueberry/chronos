import { RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { formatList } from '../recurrence/listFormatter.js'
import { formatMonth } from '../recurrence/formatMonth.js'
import { formatMonthDay } from '../recurrence/formatMonthDay.js'
import { formatWeekday } from '../recurrence/formatWeekday.js'
import { WEEKDAY_FORMATS } from '../recurrence/recurrence.constants.js'
import { ANCHOR_HINT_KEYS, MONTHLY_SKIP_FROM_DAY, REPEAT_NONE } from './eventForm.constants.js'
import { readRepeatChoices } from './readRepeatChoices.js'
import {
  LEAP_DAY,
  REPEAT_ANCHOR_HINT_KEYS,
  REPEAT_HINT_KEYS,
  REPEAT_ORDINAL_LABEL_KEYS,
  REPEAT_PATTERN_MODES,
} from './repeat.constants.js'
import { resolveRepeatPattern } from './resolveRepeatPattern.js'
import { shiftWeekdays } from './shiftWeekdays.js'
import { toRepeatPatterns } from './toRepeatPatterns.js'
import { toSeriesAnchor } from './toSeriesAnchor.js'

const seriesWeekday = (weekday) => formatWeekday(weekday, WEEKDAY_FORMATS.seriesLong)

const weeklyShiftHint = (choices, anchor, t) => {
  const days = shiftWeekdays(choices.weekdays, anchor.weekdayShift)

  return days.length > 1
    ? t(REPEAT_ANCHOR_HINT_KEYS.weeklyMany, { days: formatList(days.map(seriesWeekday)) })
    : t(ANCHOR_HINT_KEYS[RECURRENCE_FREQUENCIES.weekly], { day: seriesWeekday(days[0]) })
}

const ordinalShiftHint = (pattern, anchor, t, key, extra = {}) =>
  t(key, { ordinal: t(REPEAT_ORDINAL_LABEL_KEYS[pattern.ordinal]), weekday: seriesWeekday(anchor.weekday), ...extra })

const monthlyShiftHint = (pattern, anchor, t) => {
  if (pattern.mode === REPEAT_PATTERN_MODES.dayOfMonth) {
    return t(ANCHOR_HINT_KEYS[RECURRENCE_FREQUENCIES.monthly], { day: anchor.day })
  }

  return pattern.mode === REPEAT_PATTERN_MODES.weekdayOrdinal
    ? ordinalShiftHint(pattern, anchor, t, REPEAT_ANCHOR_HINT_KEYS.ordinalMonthly)
    : t(REPEAT_ANCHOR_HINT_KEYS.monthlyLastDay)
}

const yearlyShiftHint = (pattern, anchor, t) =>
  pattern.mode === REPEAT_PATTERN_MODES.date
    ? t(ANCHOR_HINT_KEYS[RECURRENCE_FREQUENCIES.yearly], { date: formatMonthDay(anchor.month, anchor.day) })
    : ordinalShiftHint(pattern, anchor, t, REPEAT_ANCHOR_HINT_KEYS.ordinalYearly, { month: formatMonth(anchor.month) })

const toShiftHint = (choices, anchor, patterns, t) => {
  if (!anchor.isShifted) return null

  const resolved = {
    [RECURRENCE_FREQUENCIES.weekly]: () => weeklyShiftHint(choices, anchor, t),
    [RECURRENCE_FREQUENCIES.monthly]: () => monthlyShiftHint(resolveRepeatPattern(patterns.monthly, choices.monthlyMode), anchor, t),
    [RECURRENCE_FREQUENCIES.yearly]: () => yearlyShiftHint(resolveRepeatPattern(patterns.yearly, choices.yearlyMode), anchor, t),
  }

  return resolved[choices.frequency]?.() ?? null
}

const toSkipHint = (choices, anchor, patterns, t) => {
  if (choices.frequency === RECURRENCE_FREQUENCIES.monthly) {
    const isDay = resolveRepeatPattern(patterns.monthly, choices.monthlyMode).mode === REPEAT_PATTERN_MODES.dayOfMonth

    return isDay && anchor.day >= MONTHLY_SKIP_FROM_DAY ? t(REPEAT_HINT_KEYS.monthlySkip, { day: anchor.day }) : null
  }

  const isDate = resolveRepeatPattern(patterns.yearly, choices.yearlyMode).mode === REPEAT_PATTERN_MODES.date
  const isLeapDay = anchor.month === LEAP_DAY.month && anchor.day === LEAP_DAY.day

  return choices.frequency === RECURRENCE_FREQUENCIES.yearly && isDate && isLeapDay ? t(REPEAT_HINT_KEYS.yearlyLeapDay) : null
}

export const toRepeatHints = (values, t, calendarTimeZone) => {
  const anchor = values.repeat === REPEAT_NONE ? null : toSeriesAnchor(values, calendarTimeZone)

  if (!anchor) return []

  const choices = readRepeatChoices(values)
  const patterns = toRepeatPatterns(anchor)

  return [toShiftHint(choices, anchor, patterns, t), toSkipHint(choices, anchor, patterns, t)].filter(Boolean)
}
