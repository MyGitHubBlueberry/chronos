import { useMutation } from '@tanstack/react-query'
import { verifyPassword } from '../../auth/api.js'
import { useLeaveAccountWhenGone } from '../hooks/useLeaveAccountWhenGone.js'
import { PASSWORD_FIELDS, SETTINGS_MUTATION_KEYS } from '../settings.constants.js'

export const useVerifyPassword = () => {
  const leaveAccountWhenGone = useLeaveAccountWhenGone()

  return useMutation({
    mutationKey: SETTINGS_MUTATION_KEYS.verifyPassword,
    mutationFn: (values) => verifyPassword(values[PASSWORD_FIELDS.currentPassword]),
    onError: leaveAccountWhenGone,
  })
}
