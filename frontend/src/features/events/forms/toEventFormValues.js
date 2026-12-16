import { addMinutes } from '../dates/addMinutes.js'
import { lastMomentOf } from '../dates/lastMomentOf.js'
import { toDayKey } from '../dates/toDayKey.js'
import { toTimeKey } from '../dates/toTimeKey.js'
import { EVENT_TYPES } from '../events.constants.js'
import { ALL_DAY_FALLBACK_HOUR, EVENT_DEFAULT_DURATION_MINUTES } from './eventForm.constants.js'
import { toRepeatFormValues } from './toRepeatFormValues.js'

const timedStart = (event) =>
  event.isAllDay
    ? new Date(event.start.getFullYear(), event.start.getMonth(), event.start.getDate(), ALL_DAY_FALLBACK_HOUR)
    : event.start

const timedEnd = (event, start) =>
  !event.isAllDay && event.type === EVENT_TYPES.arrangement && event.end
    ? event.end
    : addMinutes(start, EVENT_DEFAULT_DURATION_MINUTES)

export const toEventFormValues = (event, { recurrence = null, scope = null, calendarTimeZone } = {}) => {
  const start = timedStart(event)
  const end = timedEnd(event, start)
  const endDay = event.isAllDay ? lastMomentOf(event) : end

  return {
    type: event.type,
    title: event.title,
    scope,
    isAllDay: event.isAllDay,
    startDate: toDayKey(event.start),
    startTime: toTimeKey(start),
    endDate: toDayKey(endDay),
    endTime: toTimeKey(end),
    ...toRepeatFormValues(recurrence, { event, calendarTimeZone }),
    categoryId: event.categoryId,
    color: event.color?.toLowerCase() ?? null,
    description: event.description,
  }
}
