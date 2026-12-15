import { addDays } from './addDays.js'
import { MS_PER_DAY } from './dates.constants.js'
import { lastMomentOf } from './lastMomentOf.js'
import { startOfDay } from './startOfDay.js'

const calendarDaysBetween = (from, to) =>
  Math.round(
    (Date.UTC(to.getFullYear(), to.getMonth(), to.getDate()) - Date.UTC(from.getFullYear(), from.getMonth(), from.getDate())) /
      MS_PER_DAY,
  )

export const daysCoveredBy = (event) => {
  const firstDay = startOfDay(event.start)
  const dayCount = calendarDaysBetween(firstDay, lastMomentOf(event)) + 1

  return Array.from({ length: dayCount }, (_, index) => addDays(firstDay, index))
}
