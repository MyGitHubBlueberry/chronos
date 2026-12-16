import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { resolveSeriesZone } from './resolveSeriesZone.js'
import { shiftWeekday } from './shiftWeekday.js'
import { zonedDayParts } from './zonedDayParts.js'

export const toWeekdayShift = (instant, { isAllDay, calendarTimeZone }) => {
  if (isAllDay) return 0

  const series = zonedDayParts(instant, resolveSeriesZone(false, calendarTimeZone))
  const viewer = zonedDayParts(instant, getViewerTimeZone())

  return shiftWeekday(series.weekday, -viewer.weekday)
}
