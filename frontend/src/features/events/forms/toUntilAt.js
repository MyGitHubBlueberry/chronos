import { zonedFloatingToUtc } from '../dates/timeZoneConversion.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { LAST_MILLISECOND_OF_DAY } from './repeat.constants.js'

export const toUntilAt = (dayKey, isAllDay) => {
  const day = parseDayKey(dayKey)

  if (!day) return null

  const { hours, minutes, seconds, milliseconds } = LAST_MILLISECOND_OF_DAY
  const lastSecond = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes, seconds)

  if (isAllDay) {
    return new Date(Date.UTC(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes, seconds, milliseconds))
  }

  return new Date(zonedFloatingToUtc(lastSecond, getViewerTimeZone()).getTime() + milliseconds)
}
