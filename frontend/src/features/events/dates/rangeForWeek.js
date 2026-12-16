import { addDays } from './addDays.js'
import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'
import { startOfWeek } from './startOfWeek.js'
import { zonedFloatingToUtc } from './timeZoneConversion.js'
import { getViewerTimeZone } from './viewerTimeZone.js'

export const rangeForWeek = (date, weekStartsOn = WEEK_STARTS_ON) => {
  const start = startOfWeek(date, weekStartsOn)
  const timeZone = getViewerTimeZone()

  return {
    from: zonedFloatingToUtc(start, timeZone).toISOString(),
    to: zonedFloatingToUtc(addDays(start, DAYS_IN_WEEK), timeZone).toISOString(),
  }
}
