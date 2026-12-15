import { queryOptions } from '@tanstack/react-query'
import { getEvent } from '../api.js'
import { toEventViewModel } from '../viewModels/toEventViewModel.js'
import { eventKeys } from './eventKeys.constants.js'

export const eventDetailQueryOptions = (calendarId, eventId) =>
  queryOptions({
    queryKey: eventKeys.detail(calendarId, eventId),
    queryFn: async () => toEventViewModel(await getEvent(calendarId, eventId)),
  })
