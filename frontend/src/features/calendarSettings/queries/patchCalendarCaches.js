import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'

export const patchCalendarCaches = (queryClient, calendarId, update) => {
  queryClient.setQueryData(eventKeys.calendar(calendarId), (calendar) => (calendar ? update(calendar) : calendar))
  queryClient.setQueryData(calendarKeys.list, (list) =>
    list?.map((calendar) => (calendar.id === calendarId ? update(calendar) : calendar)),
  )
}
