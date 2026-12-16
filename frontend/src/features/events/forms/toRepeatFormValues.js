import { RECURRENCE_END_MODES, RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { DEFAULT_RECURRENCE_INTERVAL } from './eventForm.constants.js'
import { REPEAT_DEFAULT_VALUES } from './repeat.constants.js'
import { shiftWeekdays } from './shiftWeekdays.js'
import { toPatternMode } from './toPatternMode.js'
import { toRepeatPreset } from './toRepeatPreset.js'
import { toUntilDayKey } from './toUntilDayKey.js'
import { toWeekdayShift } from './toWeekdayShift.js'

const toEndValues = (end, isAllDay) => ({
  repeatEnd: end?.mode ?? RECURRENCE_END_MODES.never,
  repeatUntil: end?.until_at ? toUntilDayKey(end.until_at, isAllDay) : REPEAT_DEFAULT_VALUES.repeatUntil,
  repeatCount: end?.count ? String(end.count) : REPEAT_DEFAULT_VALUES.repeatCount,
})

export const toRepeatFormValues = (recurrence, { event, calendarTimeZone }) => {
  if (!recurrence) return { repeat: toRepeatPreset(null), ...REPEAT_DEFAULT_VALUES }

  const weekdayShift = toWeekdayShift(new Date(event.occurrenceStart), { isAllDay: event.isAllDay, calendarTimeZone })
  const weeklyDays = recurrence.frequency === RECURRENCE_FREQUENCIES.weekly ? (recurrence.weekly?.days_of_week ?? []) : []

  return {
    repeat: toRepeatPreset(recurrence),
    repeatFrequency: recurrence.frequency,
    repeatInterval: String(recurrence.interval ?? DEFAULT_RECURRENCE_INTERVAL),
    repeatWeekdays: shiftWeekdays(weeklyDays, -weekdayShift),
    repeatMonthlyMode: toPatternMode(recurrence.monthly, REPEAT_DEFAULT_VALUES.repeatMonthlyMode),
    repeatYearlyMode: toPatternMode(recurrence.yearly, REPEAT_DEFAULT_VALUES.repeatYearlyMode),
    ...toEndValues(recurrence.end, event.isAllDay),
  }
}
