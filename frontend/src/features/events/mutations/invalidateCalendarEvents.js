import { eventKeys } from '../queries/eventKeys.constants.js'

export const invalidateCalendarEvents = (queryClient, calendarId) =>
  Promise.all([
    queryClient.invalidateQueries({ queryKey: eventKeys.ranges(calendarId) }),
    queryClient.invalidateQueries({ queryKey: eventKeys.details(calendarId) }),
  ])
