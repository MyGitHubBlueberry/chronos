import { getDaysInMonth } from './getDaysInMonth.js'
import { readFormDates } from './readFormDates.js'
import { resolveSeriesZone } from './resolveSeriesZone.js'
import { shiftWeekday } from './shiftWeekday.js'
import { toApiStart } from './toApiStart.js'
import { zonedDayParts } from './zonedDayParts.js'

export const toSeriesAnchor = (values, calendarTimeZone) => {
  const { start } = readFormDates(values)

  if (!start) return null

  const instant = toApiStart(start, values.isAllDay)
  const series = zonedDayParts(instant, resolveSeriesZone(values.isAllDay, calendarTimeZone))
  const weekdayShift = shiftWeekday(series.weekday, -start.getDay())

  return {
    ...series,
    formWeekday: start.getDay(),
    daysInMonth: getDaysInMonth(series.year, series.month),
    weekdayShift,
    isShifted: weekdayShift !== 0,
  }
}
