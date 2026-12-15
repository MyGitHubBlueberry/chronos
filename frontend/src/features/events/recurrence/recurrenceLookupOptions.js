import { RECURRENCE_LOOKUP_STALE_MS } from '../calendarView.constants.js'
import { eventDetailQueryOptions } from '../queries/eventDetailQueryOptions.js'

export const recurrenceLookupOptions = (calendarId, eventId) => ({
  ...eventDetailQueryOptions(calendarId, eventId),
  staleTime: RECURRENCE_LOOKUP_STALE_MS,
})
