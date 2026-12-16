import { localDayToUtcIso } from '../dates/localDayToUtcIso.js'
import { zonedFloatingToUtc } from '../dates/timeZoneConversion.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'

export const toApiStart = (start, isAllDay) =>
  isAllDay ? new Date(localDayToUtcIso(start)) : zonedFloatingToUtc(start, getViewerTimeZone())
