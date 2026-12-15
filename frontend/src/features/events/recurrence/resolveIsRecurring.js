import { findCachedRecurrence } from './findCachedRecurrence.js'
import { recurrenceLookupOptions } from './recurrenceLookupOptions.js'

export const resolveIsRecurring = async (queryClient, calendarId, event) => {
  const cached = findCachedRecurrence(queryClient, calendarId, event)
  if (cached !== null) return cached

  const detail = await queryClient.fetchQuery(recurrenceLookupOptions(calendarId, event.id))

  return detail.isRecurring
}
