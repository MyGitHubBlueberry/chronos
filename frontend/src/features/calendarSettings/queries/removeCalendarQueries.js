import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { calendarSettingsKeys } from './calendarSettingsKeys.constants.js'

export const removeCalendarQueries = async (queryClient, calendarId) => {
  await queryClient.cancelQueries({ queryKey: calendarKeys.list })
  queryClient.setQueryData(calendarKeys.list, (list) => list?.filter((calendar) => calendar.id !== calendarId))

  const calendarQueryKeys = [
    calendarSettingsKeys.calendar(calendarId),
    eventKeys.calendar(calendarId),
    eventKeys.categories(calendarId),
    eventKeys.ranges(calendarId),
    eventKeys.details(calendarId),
  ]

  await Promise.all(calendarQueryKeys.map((queryKey) => queryClient.cancelQueries({ queryKey })))
  calendarQueryKeys.forEach((queryKey) => queryClient.removeQueries({ queryKey }))
  queryClient.invalidateQueries({ queryKey: calendarKeys.list })
}
