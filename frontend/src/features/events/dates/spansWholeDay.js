import { addDays } from './addDays.js'
import { hasTimeRange } from './hasTimeRange.js'
import { startOfDay } from './startOfDay.js'

export const spansWholeDay = (event, day) => {
  const dayStart = startOfDay(day)

  return !event.isAllDay && hasTimeRange(event) && event.start <= dayStart && event.end >= addDays(dayStart, 1)
}
