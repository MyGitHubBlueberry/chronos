import { useMutation, useQueryClient } from '@tanstack/react-query'
import { updateEvent } from '../api.js'
import { PAYLOAD_MODES, RECURRENCE_SCOPES } from '../events.constants.js'
import { eventMutationKeys } from '../queries/eventKeys.constants.js'
import { toEventPayload } from '../viewModels/toEventPayload.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'

export const useUpdateEvent = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.update,
    mutationFn: ({ calendarId, eventId, event, values, scope, occurrenceStart }) => {
      const mode = scope === RECURRENCE_SCOPES.this ? PAYLOAD_MODES.occurrence : PAYLOAD_MODES.update

      return updateEvent(calendarId, eventId, toEventPayload(values, mode, event), { scope, occurrenceStart })
    },
    onSuccess: (_data, { calendarId }) => {
      invalidateCalendarEvents(queryClient, calendarId)
    },
  })
}
