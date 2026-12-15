import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'
import { isSameMonth } from './isSameMonth.js'
import { startOfWeek } from './startOfWeek.js'
import { CALENDAR_GRID_KEYS } from '../calendarView.constants.js'

const clampToMonthOf = (date, day) => {
  const monthStart = new Date(day.getFullYear(), day.getMonth(), 1)
  const monthEnd = new Date(day.getFullYear(), day.getMonth() + 1, 0)
  if (date < monthStart) return monthStart

  return date > monthEnd ? monthEnd : date
}

export const targetDayInMonth = (key, day, { isRtl = false, weekStartsOn = WEEK_STARTS_ON } = {}) => {
  const step = isRtl ? -1 : 1
  const weekStart = startOfWeek(day, weekStartsOn)
  const steps = {
    [CALENDAR_GRID_KEYS.left]: -step,
    [CALENDAR_GRID_KEYS.right]: step,
    [CALENDAR_GRID_KEYS.up]: -DAYS_IN_WEEK,
    [CALENDAR_GRID_KEYS.down]: DAYS_IN_WEEK,
  }
  const rowEdges = {
    [CALENDAR_GRID_KEYS.home]: weekStart,
    [CALENDAR_GRID_KEYS.end]: addDays(weekStart, DAYS_IN_WEEK - 1),
  }

  if (key in rowEdges) return clampToMonthOf(rowEdges[key], day)
  if (!(key in steps)) return null

  const target = addDays(day, steps[key])

  return isSameMonth(target, day) ? target : day
}
