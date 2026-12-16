import { zonedDayParts } from './zonedDayParts.js'
import { resolveSeriesZone } from './resolveSeriesZone.js'

export const toSeriesDayKey = (instant, isAllDay, calendarTimeZone) => {
  const { year, month, day } = zonedDayParts(instant, resolveSeriesZone(isAllDay, calendarTimeZone))

  return [year, month, day].join('-')
}
