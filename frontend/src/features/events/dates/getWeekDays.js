import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'
import { startOfWeek } from './startOfWeek.js'

export const getWeekDays = (date, weekStartsOn = WEEK_STARTS_ON) => {
  const start = startOfWeek(date, weekStartsOn)

  return Array.from({ length: DAYS_IN_WEEK }, (_, index) => addDays(start, index))
}
