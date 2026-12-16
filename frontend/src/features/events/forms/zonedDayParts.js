import { utcToZonedFloating } from '../dates/timeZoneConversion.js'

export const zonedDayParts = (instant, timeZone) => {
  const floating = utcToZonedFloating(instant, timeZone)

  return {
    year: floating.getFullYear(),
    month: floating.getMonth() + 1,
    day: floating.getDate(),
    weekday: floating.getDay(),
  }
}
