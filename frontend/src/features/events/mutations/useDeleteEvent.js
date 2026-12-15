import { useMutation, useQueryClient } from '@tanstack/react-query'
import { deleteEvent } from '../api.js'
import { eventMutationKeys } from '../queries/eventKeys.constants.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useDeleteEvent = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.remove,
    mutationFn: ({ calendarId, eventId, scope, occurrenceStart }) => deleteEvent(calendarId, eventId, { scope, occurrenceStart }),
    onSuccess: (_data, { calendarId }) => {
      invalidateCalendarEvents(queryClient, calendarId)
    },
  })
}
