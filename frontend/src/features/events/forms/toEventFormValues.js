import { addMinutes } from '../dates/addMinutes.js'
import { lastMomentOf } from '../dates/lastMomentOf.js'
import { toDayKey } from '../dates/toDayKey.js'
import { toTimeKey } from '../dates/toTimeKey.js'
import { EVENT_TYPES, RECURRENCE_END_MODES, RECURRENCE_FREQUENCIES, RECURRENCE_MODES } from '../events.constants.js'
import {
  ALL_DAY_FALLBACK_HOUR,
  DEFAULT_RECURRENCE_INTERVAL,
  EVENT_DEFAULT_DURATION_MINUTES,
  REPEAT_CUSTOM,
  REPEAT_NONE,
} from './eventForm.constants.js'

const SIMPLE_RULES = {
  [RECURRENCE_FREQUENCIES.daily]: () => true,
  [RECURRENCE_FREQUENCIES.weekly]: (recurrence) => (recurrence.weekly?.days_of_week?.length ?? 0) <= 1,
  [RECURRENCE_FREQUENCIES.monthly]: (recurrence) =>
    !recurrence.monthly ||
    (recurrence.monthly.mode === RECURRENCE_MODES.dayOfMonth && !recurrence.monthly.is_last_day_of_month),
  [RECURRENCE_FREQUENCIES.yearly]: (recurrence) => !recurrence.yearly || recurrence.yearly.mode === RECURRENCE_MODES.date,
}

const toRepeat = (recurrence) => {
  if (!recurrence) return REPEAT_NONE

  const isSimple =
    Boolean(SIMPLE_RULES[recurrence.frequency]?.(recurrence)) &&
    (recurrence.interval ?? DEFAULT_RECURRENCE_INTERVAL) === DEFAULT_RECURRENCE_INTERVAL &&
    (recurrence.end?.mode ?? RECURRENCE_END_MODES.never) === RECURRENCE_END_MODES.never

  return isSimple ? recurrence.frequency : REPEAT_CUSTOM
}

const timedStart = (event) =>
  event.isAllDay
    ? new Date(event.start.getFullYear(), event.start.getMonth(), event.start.getDate(), ALL_DAY_FALLBACK_HOUR)
    : event.start

const timedEnd = (event, start) =>
  !event.isAllDay && event.type === EVENT_TYPES.arrangement && event.end
    ? event.end
    : addMinutes(start, EVENT_DEFAULT_DURATION_MINUTES)

export const toEventFormValues = (event, { recurrence = null, scope = null } = {}) => {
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
    repeat: toRepeat(recurrence),
    categoryId: event.categoryId,
    color: event.color?.toLowerCase() ?? null,
    description: event.description,
  }
}
