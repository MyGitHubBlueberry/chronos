import { useQueries } from '@tanstack/react-query'
import { eventDetailQueryOptions } from '../queries/eventDetailQueryOptions.js'
import { collectRecurringIds } from '../recurrence/collectRecurringIds.js'

export const useRecurringEventIds = (calendarId, events) => {
  const ids = [...new Set(events.filter((event) => !event.isRecurringKnown).map((event) => event.id))]
  const detailRecurringIds = useQueries({
    queries: ids.map((id) => ({ ...eventDetailQueryOptions(calendarId, id), enabled: false })),
    combine: (results) => ids.filter((_, index) => results[index].data?.isRecurring === true),
  })

  return new Set([...collectRecurringIds(events), ...detailRecurringIds])
}
