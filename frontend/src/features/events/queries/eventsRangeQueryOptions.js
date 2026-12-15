import { queryOptions } from '@tanstack/react-query'
import { pollWhenIdle } from '../../../shared/query/pollWhenIdle.js'
import { QUERY_POLL_INTERVAL_MS } from '../../../shared/query/queryClient.constants.js'
import { listEvents } from '../api.js'
import { toEventViewModel } from '../viewModels/toEventViewModel.js'
import { eventKeys } from './eventKeys.constants.js'
import { keepEqualEvents } from './keepEqualEvents.js'
import { keepPreviousCalendarEvents } from './keepPreviousCalendarEvents.js'

export const eventsRangeQueryOptions = (calendarId, { from, to, category, type }) => {
  const params = { from, to, category: category ?? null, type: type ?? null }

  return queryOptions({
    queryKey: eventKeys.range(calendarId, params),
    queryFn: async () =>
      (await listEvents(calendarId, { from, to, category: params.category, type: params.type })).map(toEventViewModel),
    placeholderData: keepPreviousCalendarEvents(calendarId),
    structuralSharing: keepEqualEvents,
    refetchInterval: pollWhenIdle(QUERY_POLL_INTERVAL_MS),
    refetchIntervalInBackground: false,
  })
}
