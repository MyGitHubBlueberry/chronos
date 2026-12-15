import { addDays } from '../features/events/dates/addDays.js'
import { startOfDay } from '../features/events/dates/startOfDay.js'
import { EVENT_TYPES } from '../features/events/events.constants.js'
import {
  EVENT_SEARCH_SHOWCASE_CALENDAR,
  EVENT_SEARCH_SHOWCASE_HOUR_MINUTES,
  EVENT_SEARCH_SHOWCASE_MINUTE_MS,
  EVENT_SEARCH_SHOWCASE_SERIES,
  EVENT_SEARCH_SHOWCASE_SINGLES,
} from './eventSearchShowcase.constants.js'

const toShowcaseEvent = ({ id, copy, today, day, hour, minutes, allDayLength, type, categoryId, seriesId, isDone }) => {
  const dayStart = addDays(today, day)
  const isAllDay = allDayLength !== undefined
  const start = isAllDay ? dayStart : new Date(dayStart.getTime() + hour * EVENT_SEARCH_SHOWCASE_HOUR_MINUTES * EVENT_SEARCH_SHOWCASE_MINUTE_MS)
  const end = isAllDay ? addDays(dayStart, allDayLength) : minutes ? new Date(start.getTime() + minutes * EVENT_SEARCH_SHOWCASE_MINUTE_MS) : null

  return {
    id,
    key: `${id}:${start.toISOString()}`,
    calendarId: EVENT_SEARCH_SHOWCASE_CALENDAR.id,
    authorId: null,
    type: type ?? EVENT_TYPES.arrangement,
    title: copy.title,
    description: copy.description,
    start,
    end,
    isAllDay,
    isDone: isDone === true,
    categoryId: categoryId ?? null,
    color: null,
    isRecurring: Boolean(seriesId),
    seriesId: seriesId ?? null,
    occurrenceStart: start.toISOString(),
  }
}

const seriesEvents = (today, copyEvents) =>
  Object.entries(EVENT_SEARCH_SHOWCASE_SERIES).flatMap(([copyKey, series]) =>
    Array.from({ length: Math.floor((series.toDay - series.fromDay) / series.everyDays) + 1 }, (_, index) => {
      const day = series.fromDay + index * series.everyDays
      const isSeries = series.isSeries ?? true

      return toShowcaseEvent({
        ...series,
        id: isSeries ? copyKey : `${copyKey}-${index}`,
        seriesId: isSeries ? copyKey : null,
        copy: copyEvents[copyKey],
        today,
        day,
      })
    }),
  )

export const buildShowcaseSearchEvents = (now, copyEvents) => {
  const today = startOfDay(new Date(now))

  return [
    ...seriesEvents(today, copyEvents),
    ...EVENT_SEARCH_SHOWCASE_SINGLES.map((single) =>
      toShowcaseEvent({ ...single, id: single.copyKey, copy: copyEvents[single.copyKey], today }),
    ),
  ]
}
