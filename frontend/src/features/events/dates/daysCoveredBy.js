import { addDays } from './addDays.js'
import { calendarDaysBetween } from './calendarDaysBetween.js'
import { lastMomentOf } from './lastMomentOf.js'
import { startOfDay } from './startOfDay.js'

export const daysCoveredBy = (event) => {
  const firstDay = startOfDay(event.start)
  const dayCount = calendarDaysBetween(firstDay, lastMomentOf(event)) + 1

  return Array.from({ length: dayCount }, (_, index) => addDays(firstDay, index))
}
