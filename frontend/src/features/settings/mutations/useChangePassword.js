import { useMutation } from '@tanstack/react-query'
import { useRevalidator } from 'react-router'
import { changePassword } from '../../auth/api.js'
import { useLeaveAccountWhenGone } from '../hooks/useLeaveAccountWhenGone.js'
import { SETTINGS_MUTATION_KEYS } from '../settings.constants.js'

export const useChangePassword = () => {
  const { revalidate } = useRevalidator()
  const leaveAccountWhenGone = useLeaveAccountWhenGone()

  return useMutation({
    mutationKey: SETTINGS_MUTATION_KEYS.changePassword,
    mutationFn: changePassword,
    onSuccess: () => revalidate(),
    onError: leaveAccountWhenGone,
  })
}
