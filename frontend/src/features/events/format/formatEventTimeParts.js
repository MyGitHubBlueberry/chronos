import { isSameDay } from '../dates/isSameDay.js'
import { lastMomentOf } from '../dates/lastMomentOf.js'
import { EVENT_TYPES } from '../events.constants.js'
import { dateFormatters } from './dateFormatters.js'

const formatAllDay = (event, t) => {
  const lastDay = lastMomentOf(event)

  return isSameDay(event.start, lastDay)
    ? [t('card.allDay')]
    : [t('card.allDay'), dateFormatters.dateShort.formatRange(event.start, lastDay)]
}

const formatTimeRange = (event) => {
  const formatter = isSameDay(event.start, lastMomentOf(event)) ? dateFormatters.time : dateFormatters.dateTime

  return formatter.formatRange(event.start, event.end)
}

export const formatEventTimeParts = (event, t) => {
  if (event.isAllDay) return formatAllDay(event, t)

  const hasRange = event.type === EVENT_TYPES.arrangement && event.end && event.end > event.start

  return [hasRange ? formatTimeRange(event) : dateFormatters.time.format(event.start)]
}
