import { MS_PER_DAY } from './dates.constants.js'
import { hasTimeRange } from './hasTimeRange.js'
import { spansWholeDay } from './spansWholeDay.js'

export const isAllDayLaneEvent = (event, days) =>
  event.isAllDay ||
  (hasTimeRange(event) && event.end - event.start >= MS_PER_DAY) ||
  days.some((day) => spansWholeDay(event, day))
