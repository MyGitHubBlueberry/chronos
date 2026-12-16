import { useMutation, useQueryClient } from '@tanstack/react-query'
import { calendarSettingsKeys } from '../../calendarSettings/queries/calendarSettingsKeys.constants.js'
import { removeAttendee } from '../api.js'
import { invalidateCalendarEvents } from './invalidateCalendarEvents.js'
import { eventMutationKeys } from '../queries/eventKeys.constants.js'

export const useRemoveInvitee = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: eventMutationKeys.removeAttendee,
    mutationFn: ({ calendarId, eventId, userId }) => removeAttendee(calendarId, eventId, userId),
    onSuccess: (_data, { calendarId, eventId }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.invites(calendarId, eventId) }),
        invalidateCalendarEvents(queryClient, calendarId),
      ]),
  })
}
