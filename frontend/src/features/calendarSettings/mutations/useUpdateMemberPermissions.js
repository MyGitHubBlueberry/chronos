import { useMutation, useQueryClient } from '@tanstack/react-query'
import { LAST_PENDING_MUTATION_COUNT, MEMBER_PERMISSIONS_SCOPE } from '../calendarSettings.constants.js'
import { updateMemberPermissions } from '../api.js'
import { eventKeys } from '../../events/queries/eventKeys.constants.js'
import { calendarSettingsKeys, calendarSettingsMutationKeys } from '../queries/calendarSettingsKeys.constants.js'
import { toMemberPermissionsPayload } from '../viewModels/toMemberPermissionsPayload.js'

const patchMemberPermissions = (queryClient, calendarId, userId, patch) =>
  queryClient.setQueryData(calendarSettingsKeys.members(calendarId), (members) =>
    members?.map((member) =>
      member.userId === userId ? { ...member, permissions: { ...member.permissions, ...patch } } : member,
    ),
  )

const pickPermissions = (member, patch) => Object.fromEntries(Object.keys(patch).map((name) => [name, member.permissions[name]]))

export const useUpdateMemberPermissions = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: calendarSettingsMutationKeys.updateMemberPermissions,
    scope: MEMBER_PERMISSIONS_SCOPE,
    mutationFn: ({ calendarId, userId, patch }) =>
      updateMemberPermissions(calendarId, userId, toMemberPermissionsPayload(patch)),
    onMutate: async ({ calendarId, userId, patch }) => {
      await queryClient.cancelQueries({ queryKey: calendarSettingsKeys.members(calendarId) })

      const previous = queryClient
        .getQueryData(calendarSettingsKeys.members(calendarId))
        ?.find((member) => member.userId === userId)

      patchMemberPermissions(queryClient, calendarId, userId, patch)

      return { rollback: previous ? pickPermissions(previous, patch) : null }
    },
    onError: (_error, { calendarId, userId }, context) => {
      if (context?.rollback) patchMemberPermissions(queryClient, calendarId, userId, context.rollback)
    },
    onSettled: (_data, _error, { calendarId }) => {
      const isLastPending =
        queryClient.isMutating({ mutationKey: calendarSettingsMutationKeys.updateMemberPermissions }) ===
        LAST_PENDING_MUTATION_COUNT
      if (!isLastPending) return undefined

      return Promise.all([
        queryClient.invalidateQueries({ queryKey: calendarSettingsKeys.members(calendarId) }),
        queryClient.invalidateQueries({ queryKey: eventKeys.calendar(calendarId) }),
      ])
    },
  })
}
