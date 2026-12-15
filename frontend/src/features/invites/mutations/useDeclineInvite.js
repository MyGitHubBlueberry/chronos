import { useMutation, useQueryClient } from '@tanstack/react-query'
import { notificationKeys } from '../../notifications/queries/notificationKeys.constants.js'
import { declineInvite } from '../api.js'
import { inviteKeys, inviteMutationKeys } from '../queries/inviteKeys.constants.js'

export const useDeclineInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: inviteMutationKeys.decline,
    mutationFn: declineInvite,
    onSuccess: (_invite, token) => {
      queryClient.invalidateQueries({ queryKey: inviteKeys.preview(token), exact: true })

      return queryClient.invalidateQueries({ queryKey: notificationKeys.all })
    },
  })
}
