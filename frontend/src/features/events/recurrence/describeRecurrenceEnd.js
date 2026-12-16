import { utcDateToLocalDay } from '../dates/utcDateToLocalDay.js'
import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { RECURRENCE_END_MODES } from '../events.constants.js'
import { formatLongDate } from './formatLongDate.js'
import { RECURRENCE_SUMMARY_KEYS } from './recurrence.constants.js'

const toViewerDay = (untilAt, isAllDay, viewerTimeZone) =>
  isAllDay ? utcDateToLocalDay(untilAt) : utcToZonedFloating(new Date(untilAt), viewerTimeZone)

export const describeRecurrenceEnd = (end, { t, isAllDay, viewerTimeZone }) => {
  if (end?.mode === RECURRENCE_END_MODES.until && end.until_at) {
    return t(RECURRENCE_SUMMARY_KEYS.until, {
      date: formatLongDate(toViewerDay(end.until_at, isAllDay, viewerTimeZone)),
    })
  }

  if (end?.mode === RECURRENCE_END_MODES.count && end.count) return t(RECURRENCE_SUMMARY_KEYS.count, { count: end.count })

  return null
}
