import { useMutation, useQueryClient } from '@tanstack/react-query'
import { calendarKeys } from '../../calendar/queries/calendarKeys.constants.js'
import { notificationKeys } from '../../notifications/queries/notificationKeys.constants.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { joinInvite } from '../api.js'
import { INVITE_TYPES } from '../invites.constants.js'
import { inviteMutationKeys } from '../queries/inviteKeys.constants.js'

export const useJoinInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: inviteMutationKeys.join,
    mutationFn: joinInvite,
    onSuccess: (_invite, { type }) =>
      Promise.all([
        queryClient.invalidateQueries({ queryKey: calendarKeys.list }),
        queryClient.invalidateQueries({ queryKey: eventKeys.rangesRoot }),
        type === INVITE_TYPES.direct ? queryClient.invalidateQueries({ queryKey: notificationKeys.all }) : null,
      ]),
  })
}
