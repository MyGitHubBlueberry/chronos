import { DEFAULT_RECURRENCE_INTERVAL } from '../forms/eventForm.constants.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { describeRecurrenceEnd } from './describeRecurrenceEnd.js'
import { describeRecurrencePattern } from './describeRecurrencePattern.js'
import { RECURRENCE_SUMMARY_KEYS } from './recurrence.constants.js'

export const describeRecurrence = (
  recurrence,
  { t, isAllDay = false, weekdayShift = 0, viewerTimeZone = getViewerTimeZone() },
) => {
  if (!recurrence) return null

  const frequency = t(RECURRENCE_SUMMARY_KEYS.frequency[recurrence.frequency], {
    count: recurrence.interval ?? DEFAULT_RECURRENCE_INTERVAL,
  })
  const detail = describeRecurrencePattern(recurrence, { t, weekdayShift })
  const end = describeRecurrenceEnd(recurrence.end, { t, isAllDay, viewerTimeZone })
  const withDetail = detail ? t(RECURRENCE_SUMMARY_KEYS.withDetail, { frequency, detail }) : frequency

  return end ? t(RECURRENCE_SUMMARY_KEYS.withEnd, { text: withDetail, end }) : withDetail
}
