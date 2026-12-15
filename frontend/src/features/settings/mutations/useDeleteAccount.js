import { useMutation } from '@tanstack/react-query'
import { deleteAccount } from '../../auth/api.js'
import { useLeaveAccount } from '../hooks/useLeaveAccount.js'
import { isAccountGoneError } from '../isAccountGoneError.js'
import { DELETE_ACCOUNT_FIELDS, SETTINGS_MUTATION_KEYS } from '../settings.constants.js'

export const useDeleteAccount = () => {
  const leaveAccount = useLeaveAccount()

  return useMutation({
    mutationKey: SETTINGS_MUTATION_KEYS.deleteAccount,
    mutationFn: (values) => deleteAccount(values[DELETE_ACCOUNT_FIELDS.password]),
    onSuccess: () => {
      leaveAccount()
    },
    onError: (error) => {
      if (isAccountGoneError(error)) leaveAccount()
    },
  })
}
