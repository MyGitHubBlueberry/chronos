import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'
import { startOfWeek } from './startOfWeek.js'

export const rangeForWeek = (date, weekStartsOn = WEEK_STARTS_ON) => {
  const start = startOfWeek(date, weekStartsOn)

  return { from: start.toISOString(), to: addDays(start, DAYS_IN_WEEK).toISOString() }
}
