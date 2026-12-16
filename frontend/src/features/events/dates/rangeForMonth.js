import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'
import { startOfWeek } from './startOfWeek.js'
import { zonedFloatingToUtc } from './timeZoneConversion.js'
import { getViewerTimeZone } from './viewerTimeZone.js'

export const rangeForMonth = (date, weekStartsOn = WEEK_STARTS_ON) => {
  const firstDay = new Date(date.getFullYear(), date.getMonth(), 1)
  const lastDay = new Date(date.getFullYear(), date.getMonth() + 1, 0)
  const timeZone = getViewerTimeZone()

  return {
    from: zonedFloatingToUtc(startOfWeek(firstDay, weekStartsOn), timeZone).toISOString(),
    to: zonedFloatingToUtc(addDays(startOfWeek(lastDay, weekStartsOn), DAYS_IN_WEEK), timeZone).toISOString(),
  }
}
