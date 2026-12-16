import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteEvent } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useDeleteReminder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.deleteReminder,
    mutationFn: ({ calendarId, reminderId }) => deleteEvent(calendarId, reminderId),
    onSuccess: (_data, { calendarId, eventId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: eventKeys.reminders(calendarId, eventId) }),
        invalidateCalendarEvents(queryClient, calendarId),
      ]),
  })
}
