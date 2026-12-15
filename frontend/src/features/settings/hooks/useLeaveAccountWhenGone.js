import { isAccountGoneError } from '../isAccountGoneError.js'
import { useLeaveAccount } from './useLeaveAccount.js'

export const useLeaveAccountWhenGone = () => {
  const leaveAccount = useLeaveAccount()

  return (error) => {
    if (isAccountGoneError(error)) leaveAccount()
  }
}
