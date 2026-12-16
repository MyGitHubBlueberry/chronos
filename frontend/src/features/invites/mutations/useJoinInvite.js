import { useMutation, useQueryClient } from '@tanstack/react-query'
import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { notificationKeys } from '../../notifications/queries/notificationKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { joinInvite } from '../api.js'
import { inviteMutationKeys } from '../queries/inviteKeys.constants.js'

export const useJoinInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: inviteMutationKeys.join,
    mutationFn: joinInvite,
    onSuccess: () =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: calendarKeys.list }),
        queryClient.invalidateQueries({ queryKey: eventKeys.rangesRoot }),
        queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
      ]),
  })
}
