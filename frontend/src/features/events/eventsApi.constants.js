export const EVENTS_PAGE_LIMIT = 100

export const FIRST_PAGE = 1

export const EVENTS_MAX_RANGE_MS = 366 * 86_400_000

export const EVENTS_API_PATHS = Object.freeze({
  calendar: (calendarId) => `/calendar/${encodeURIComponent(calendarId)}`,
  preferences: (calendarId) => `/calendar/${encodeURIComponent(calendarId)}/preferences`,
  events: (calendarId) => `/calendar/${encodeURIComponent(calendarId)}/events`,
  event: (calendarId, eventId) => `/calendar/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}`,
  eventAttendee: (calendarId, eventId, userId) =>
    `/calendar/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}/attendees/${encodeURIComponent(userId)}`,
  eventReminders: (calendarId, eventId) =>
    `/calendar/${encodeURIComponent(calendarId)}/events/${encodeURIComponent(eventId)}/reminders`,
  categories: (calendarId) => `/calendar/${encodeURIComponent(calendarId)}/categories`,
  category: (calendarId, categoryId) =>
    `/calendar/${encodeURIComponent(calendarId)}/categories/${encodeURIComponent(categoryId)}`,
})

export const EVENTS_QUERY_PARAMS = Object.freeze({
  from: 'from',
  to: 'to',
  type: 'type',
  category: 'category',
  page: 'page',
  limit: 'limit',
  scope: 'scope',
  occurrenceStart: 'occurrence_start_at',
})

export const TASK_DONE_FIELD = 'is_done'
