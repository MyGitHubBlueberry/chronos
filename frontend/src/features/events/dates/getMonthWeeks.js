import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, MS_PER_DAY, WEEK_STARTS_ON } from './dates.constants.js'
import { getWeekDays } from './getWeekDays.js'
import { startOfWeek } from './startOfWeek.js'

export const getMonthWeeks = (month, weekStartsOn = WEEK_STARTS_ON) => {
  const firstWeekStart = startOfWeek(new Date(month.getFullYear(), month.getMonth(), 1), weekStartsOn)
  const lastWeekStart = startOfWeek(new Date(month.getFullYear(), month.getMonth() + 1, 0), weekStartsOn)
  const weekCount = Math.round((lastWeekStart - firstWeekStart) / MS_PER_DAY / DAYS_IN_WEEK) + 1

  return Array.from({ length: weekCount }, (_, index) =>
    getWeekDays(addDays(firstWeekStart, index * DAYS_IN_WEEK), weekStartsOn),
  )
}
