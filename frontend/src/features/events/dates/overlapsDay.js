import { addDays } from './addDays.js'
import { lastMomentOf } from './lastMomentOf.js'
import { startOfDay } from './startOfDay.js'

export const overlapsDay = (event, day) => {
  const dayStart = startOfDay(day)

  return event.start < addDays(dayStart, 1) && lastMomentOf(event) >= dayStart
}
