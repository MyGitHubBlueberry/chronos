import { queryOptions } from '@tanstack/react-query'
import { listEvents } from '../api.js'
import { toEventViewModel } from '../viewModels/toEventViewModel.js'
import { eventKeys } from './eventKeys.constants.js'
import { keepPreviousCalendarEvents } from './keepPreviousCalendarEvents.js'

export const eventsRangeQueryOptions = (calendarId, { from, to, category, type }) => {
  const params = { from, to, category: category ?? null, type: type ?? null }

  return queryOptions({
    queryKey: eventKeys.range(calendarId, params),
    queryFn: async () =>
      (await listEvents(calendarId, { from, to, category: params.category, type: params.type })).map(toEventViewModel),
    placeholderData: keepPreviousCalendarEvents(calendarId),
  })
}
