import { toDayKey } from '../dates/toDayKey.js'
import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { utcDateToLocalDay } from '../dates/utcDateToLocalDay.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'

export const toUntilDayKey = (untilAt, isAllDay) =>
  toDayKey(isAllDay ? utcDateToLocalDay(untilAt) : utcToZonedFloating(new Date(untilAt), getViewerTimeZone()))
