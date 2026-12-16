import { RECURRENCE_FREQUENCIES, RECURRENCE_MODES } from '../events.constants.js'
import { REPEAT_ORDINAL_LABEL_KEYS } from '../forms/repeat.constants.js'
import { shiftWeekday } from '../forms/shiftWeekday.js'
import { sortWeekdays } from '../forms/sortWeekdays.js'
import { formatList } from './listFormatter.js'
import { formatMonth } from './formatMonth.js'
import { formatMonthDay } from './formatMonthDay.js'
import { formatWeekday } from './formatWeekday.js'
import { RECURRENCE_SUMMARY_KEYS, WEEKDAY_FORMATS } from './recurrence.constants.js'

const viewerWeekdayNames = (weekdays, weekdayShift, format) =>
  formatList(sortWeekdays(weekdays.map((weekday) => shiftWeekday(weekday, -weekdayShift))).map((weekday) => formatWeekday(weekday, format)))

const describeOrdinal = (pattern, { t, weekdayShift }, key, extra = {}) =>
  t(key, {
    ordinal: t(REPEAT_ORDINAL_LABEL_KEYS[pattern.ordinal]),
    weekday: viewerWeekdayNames(pattern.days_of_week ?? [], weekdayShift, WEEKDAY_FORMATS.long),
    ...extra,
  })

const describeMonthly = (monthly, context) => {
  if (!monthly) return null
  if (monthly.mode === RECURRENCE_MODES.weekdayOrdinal) return describeOrdinal(monthly, context, RECURRENCE_SUMMARY_KEYS.monthlyOrdinal)
  if (monthly.is_last_day_of_month) return context.t(RECURRENCE_SUMMARY_KEYS.monthlyLastDay)

  return context.t(RECURRENCE_SUMMARY_KEYS.monthlyDay, { day: monthly.day_of_month })
}

const describeYearly = (yearly, context) => {
  if (!yearly) return null
  if (yearly.mode === RECURRENCE_MODES.weekdayOrdinal) {
    return describeOrdinal(yearly, context, RECURRENCE_SUMMARY_KEYS.yearlyOrdinal, { month: formatMonth(yearly.month) })
  }

  return context.t(RECURRENCE_SUMMARY_KEYS.yearlyDate, { date: formatMonthDay(yearly.month, yearly.day_of_month) })
}

const PATTERN_DESCRIBERS = {
  [RECURRENCE_FREQUENCIES.daily]: () => null,
  [RECURRENCE_FREQUENCIES.weekly]: (recurrence, { t, weekdayShift }) =>
    recurrence.weekly?.days_of_week?.length
      ? t(RECURRENCE_SUMMARY_KEYS.weekly, { days: viewerWeekdayNames(recurrence.weekly.days_of_week, weekdayShift, WEEKDAY_FORMATS.short) })
      : null,
  [RECURRENCE_FREQUENCIES.monthly]: (recurrence, context) => describeMonthly(recurrence.monthly, context),
  [RECURRENCE_FREQUENCIES.yearly]: (recurrence, context) => describeYearly(recurrence.yearly, context),
}

export const describeRecurrencePattern = (recurrence, context) => PATTERN_DESCRIBERS[recurrence.frequency]?.(recurrence, context) ?? null
