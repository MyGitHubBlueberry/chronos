import { useMutation, useQueryClient } from '@tanstack/react-query'
import { createInvite } from '../api.js'
import { calendarSettingsKeys, calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { toInvitePayload } from '../viewModels/toInvitePayload.js'
import { toInviteViewModel } from '../viewModels/toInviteViewModel.js'

export const useCreateInvite = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.createInvite,
    mutationFn: async ({ calendarId, values }) => toInviteViewModel(await createInvite(calendarId, toInvitePayload(values))),
    onSuccess: (_invite, { calendarId }) => queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.invites(calendarId) }),
  })
}
