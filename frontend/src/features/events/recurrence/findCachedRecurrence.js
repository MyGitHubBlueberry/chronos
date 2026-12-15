import { eventKeys } from '../queries/eventKeys.constants.js'
import { collectRecurringIds } from './collectRecurringIds.js'

export const findCachedRecurrence = (queryClient, calendarId, event) => {
  if (event.isRecurring) return true

  const cachedEvents = queryClient
    .getQueriesData({ queryKey: eventKeys.ranges(calendarId) })
    .flatMap(([, events]) => events ?? [])

  if (collectRecurringIds(cachedEvents).has(event.id)) return true

  const detail = queryClient.getQueryData(eventKeys.detail(calendarId, event.id))

  return detail ? detail.isRecurring : null
}
