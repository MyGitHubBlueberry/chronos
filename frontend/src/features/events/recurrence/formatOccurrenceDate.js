import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { utcDateToLocalDay } from '../dates/utcDateToLocalDay.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { dateFormatters } from '../format/dateFormatters.js'

export const formatOccurrenceDate = (occurrenceStart, isAllDay) => {
  if (!occurrenceStart) return null

  return dateFormatters.weekdayDate.format(
    isAllDay ? utcDateToLocalDay(occurrenceStart) : utcToZonedFloating(new Date(occurrenceStart), getViewerTimeZone()),
  )
}
