import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createEvent } from '../api.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useCreateReminder = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.createReminder,
    mutationFn: ({ calendarId, eventId, body }) => createEvent(calendarId, { ...body, related_event: eventId }),
    onSuccess: (_data, { calendarId, eventId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: eventKeys.reminders(calendarId, eventId) }),
        invalidateCalendarEvents(queryClient, calendarId),
      ]),
  })
}
