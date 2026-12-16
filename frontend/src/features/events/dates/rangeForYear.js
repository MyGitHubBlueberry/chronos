import { zonedFloatingToUtc } from './timeZoneConversion.js'
import { getViewerTimeZone } from './viewerTimeZone.js'

export const rangeForYear = (date) => {
  const timeZone = getViewerTimeZone()

  return {
    from: zonedFloatingToUtc(new Date(date.getFullYear(), 0, 1), timeZone).toISOString(),
    to: zonedFloatingToUtc(new Date(date.getFullYear() + 1, 0, 1), timeZone).toISOString(),
  }
}
