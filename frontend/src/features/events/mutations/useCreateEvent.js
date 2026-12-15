import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createEvent } from '../api.js'
import { PAYLOAD_MODES } from '../events.constants.js'
import { eventMutationKeys } from '../queries/eventKeys.constants.js'
import { toEventPayload } from '../viewModels/toEventPayload.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useCreateEvent = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.create,
    mutationFn: ({ calendarId, values }) => createEvent(calendarId, toEventPayload(values, PAYLOAD_MODES.create)),
    onSuccess: (_data, { calendarId }) => {
      invalidateCalendarEvents(queryClient, calendarId)
    },
  })
}
