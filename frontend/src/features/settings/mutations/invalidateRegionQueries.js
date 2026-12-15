import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'

export const invalidateRegionQueries = (queryClient) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: eventKeys.all }),
    queryClient.invalidateQueries({ queryKey: calendarKeys.list }),
  ])
