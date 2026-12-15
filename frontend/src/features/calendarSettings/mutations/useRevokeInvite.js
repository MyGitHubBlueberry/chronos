import { useMutation, useQueryClient } from '@tanstack/react-query'
import { revokeInvite } from '../api.js'
import { calendarSettingsKeys, calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'

export const useRevokeInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.revokeInvite,
    mutationFn: ({ calendarId, inviteId }) => revokeInvite(calendarId, inviteId),
    onSuccess: (_data, { calendarId, inviteId }) => {
      queryClient.setQueryData(calendarSettingsKeys.invites(calendarId), (invites) =>
        invites?.filter((invite) => invite.id !== inviteId),
      )
    },
    onSettled: (_data, _error, { calendarId }) =>
      queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.invites(calendarId) }),
  })
}
