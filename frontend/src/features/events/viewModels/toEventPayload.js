import {
  OCCURRENCE_PAYLOAD_NEEDS_EVENT_MESSAGE,
  PAYLOAD_KEYS_BY_MODE,
  PAYLOAD_MODES,
  PAYLOAD_NON_NULLABLE_KEYS,
} from '../events.constants.js'
import { localDayToUtcIso } from '../dates/localDayToUtcIso.js'
import { zonedFloatingToUtc } from '../dates/timeZoneConversion.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'

const toApiDate = (value, isAllDay) => {
  if (value === undefined || value === null) return undefined

  return isAllDay ? localDayToUtcIso(value) : zonedFloatingToUtc(value, getViewerTimeZone()).toISOString()
}

const resolveIsAllDay = (values, mode, originalEvent) => {
  if (mode !== PAYLOAD_MODES.occurrence) return values.isAllDay

  if (typeof originalEvent?.isAllDay !== 'boolean') {
    throw new TypeError(OCCURRENCE_PAYLOAD_NEEDS_EVENT_MESSAGE)
  }

  return originalEvent.isAllDay
}

const toRawPayload = (values, isAllDay) => ({
  type: values.type,
  title: values.title,
  description: values.description,
  start_at: toApiDate(values.start, isAllDay),
  end_at: toApiDate(values.end, isAllDay),
  is_all_day: values.isAllDay,
  color: values.color,
  category: values.categoryId,
  recurrence: values.recurrence,
  duration_minutes: values.durationMinutes,
  is_done: values.isDone,
  is_cancelled: values.isCancelled,
  related_event: values.reminder?.relatedEventId,
  related_occurrence_start_at: values.reminder?.relatedOccurrenceStart,
  anchor: values.reminder?.anchor,
  offset: values.reminder?.offset,
  offset_unit: values.reminder?.offsetUnit,
})

const isSendable = (key, value) => value !== undefined && !(value === null && PAYLOAD_NON_NULLABLE_KEYS.includes(key))

export const toEventPayload = (values, mode = PAYLOAD_MODES.create, originalEvent = null) => {
  const allowedKeys = PAYLOAD_KEYS_BY_MODE[mode]
  const isAllDay = resolveIsAllDay(values, mode, originalEvent)

  return Object.fromEntries(
    Object.entries(toRawPayload(values, isAllDay)).filter(([key, value]) => allowedKeys.includes(key) && isSendable(key, value)),
  )
}
