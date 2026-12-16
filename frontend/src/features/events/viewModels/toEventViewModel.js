import { EVENT_TYPES, REMINDER_ANCHORS } from '../events.constants.js'
import { utcDateToLocalDay } from '../dates/utcDateToLocalDay.js'
import { utcToZonedFloating } from '../dates/timeZoneConversion.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'

const toReminder = (raw) => ({
  anchor: raw.anchor ?? null,
  offset: raw.offset ?? null,
  offsetUnit: raw.offset_unit ?? null,
  relatedEventId: raw.related_event ?? null,
  relatedOccurrenceStart: raw.related_occurrence_start_at ?? null,
})

export const toEventViewModel = (raw) => {
  const isAllDay = raw.is_all_day === true
  const toDate = isAllDay ? utcDateToLocalDay : (value) => utcToZonedFloating(new Date(value), getViewerTimeZone())
  const occurrenceStart = raw.occurrence_start_at ?? raw.start_at
  const isRecurring = raw.is_recurring ?? (Boolean(raw.recurrence) || occurrenceStart !== raw.start_at)
  const reminder = raw.type === EVENT_TYPES.reminder ? toReminder(raw) : null

  return {
    id: raw._id,
    key: `${raw._id}:${occurrenceStart}`,
    calendarId: raw.calendar,
    type: raw.type,
    title: raw.title,
    description: raw.description ?? '',
    start: toDate(raw.start_at),
    end: raw.end_at ? toDate(raw.end_at) : null,
    isAllDay,
    isDone: raw.type === EVENT_TYPES.task && raw.is_done === true,
    categoryId: raw.category ?? null,
    color: raw.color || null,
    authorId: raw.author ?? null,
    attendeeIds: raw.attendees ?? [],
    isOccurrenceAttendee: raw.occurrence_attendee === true,
    durationMinutes: raw.duration_minutes ?? null,
    isRecurring,
    isRecurringKnown: typeof raw.is_recurring === 'boolean',
    recurrence: raw.recurrence ?? null,
    occurrenceStart,
    seriesId: isRecurring ? raw._id : null,
    reminder,
    isRelativeReminder: Boolean(reminder?.anchor) && reminder.anchor !== REMINDER_ANCHORS.absolute,
    isHolidayEvent: Boolean(raw.holiday_key),
  }
}
