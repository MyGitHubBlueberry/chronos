import { findCachedRecurrence } from './findCachedRecurrence.js'
import { recurrenceLookupOptions } from './recurrenceLookupOptions.js'

export const warmRecurrenceLookup = (queryClient, calendarId, event) => {
  if (findCachedRecurrence(queryClient, calendarId, event) === null) {
    queryClient.prefetchQuery(recurrenceLookupOptions(calendarId, event.id))
  }
}
