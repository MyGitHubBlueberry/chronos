import { useMutation, useQueryClient } from '@tanstack/react-query'
import { calendarSettingsKeys } from '../../calendarSettings/queries/calendarSettingsKeys.constants.js'
import { removeAttendee } from '../api.js'
import { isAttendeeAlreadyGone } from '../isAttendeeAlreadyGone.js'
import { eventKeys, eventMutationKeys } from '../queries/eventKeys.constants.js'

export const useRemoveInvitee = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.removeAttendee,
    mutationFn: ({ calendarId, eventId, userId, occurrenceStart }) =>
      removeAttendee(calendarId, eventId, userId, { occurrenceStart }).catch((error) => {
        if (isAttendeeAlreadyGone(error)) return undefined
        throw error
      }),
    onSettled: (_data, _error, { calendarId, eventId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.invites(calendarId, eventId) }),
        queryClient.invalidateQueries({ queryKey: eventKeys.rangesRoot }),
        queryClient.invalidateQueries({ queryKey: eventKeys.details(calendarId) }),
      ]),
  })
}
