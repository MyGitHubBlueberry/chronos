import { useMutation, useQueryClient } from '@tanstack/react-query'
import { useRevalidator } from 'react-router'
import { hasSession, updateSessionUser } from '../../../shared/api/index.js'
import { updateProfile } from '../../auth/api.js'
import { invalidateAllMembersQueries } from '../../calendarSettings/queries/invalidateAllMembersQueries.js'
import { useLeaveAccountWhenGone } from '../hooks/useLeaveAccountWhenGone.js'
import { REGION_FIELDS, SETTINGS_MUTATION_KEYS } from '../settings.constants.js'
import { invalidateRegionQueries } from './invalidateRegionQueries.js'

export const useUpdateProfile = () => {
  const queryClient = useQueryClient()
  const { revalidate } = useRevalidator()
  const leaveAccountWhenGone = useLeaveAccountWhenGone()

  return useMutation({
    mutationKey: SETTINGS_MUTATION_KEYS.updateProfile,
    mutationFn: updateProfile,
    onSuccess: async (user, changes) => {
      updateSessionUser(user)

      if (!hasSession()) return

      invalidateAllMembersQueries(queryClient)

      if (REGION_FIELDS.countryCode in changes) invalidateRegionQueries(queryClient)

      await revalidate()
    },
    onError: leaveAccountWhenGone,
  })
}
