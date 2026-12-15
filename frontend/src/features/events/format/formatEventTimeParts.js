import { hasTimeRange } from '../dates/hasTimeRange.js'
import { isSameDay } from '../dates/isSameDay.js'
import { lastMomentOf } from '../dates/lastMomentOf.js'
import { dateFormatters } from './dateFormatters.js'

const formatDateSpan = (event) => {
  const lastDay = lastMomentOf(event)

  return isSameDay(event.start, lastDay)
    ? dateFormatters.weekdayDate.format(event.start)
    : dateFormatters.weekdayDate.formatRange(event.start, lastDay)
}

const formatAllDay = (event, t, withDate) => {
  const lastDay = lastMomentOf(event)

  if (withDate) return [formatDateSpan(event), t('card.allDay')]

  return isSameDay(event.start, lastDay)
    ? [t('card.allDay')]
    : [t('card.allDay'), dateFormatters.dateShort.formatRange(event.start, lastDay)]
}

const formatTimeRange = (event) => {
  const formatter = isSameDay(event.start, lastMomentOf(event)) ? dateFormatters.time : dateFormatters.dateTime

  return formatter.formatRange(event.start, event.end)
}

const formatTimed = (event, withDate) => {
  const hasRange = hasTimeRange(event)
  const time = hasRange ? formatTimeRange(event) : dateFormatters.time.format(event.start)

  return withDate && (!hasRange || isSameDay(event.start, lastMomentOf(event)))
    ? [dateFormatters.weekdayDate.format(event.start), time]
    : [time]
}

export const formatEventTimeParts = (event, t, { withDate = false } = {}) =>
  event.isAllDay ? formatAllDay(event, t, withDate) : formatTimed(event, withDate)
