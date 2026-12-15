import { useEffect } from 'react'
import { PENDING_INVITE_CLEAR_KINDS } from '../invites.constants.js'
import { clearPendingInvite } from '../pendingInvite.js'

export const useClearPendingInviteOn = (statusKind) => {
  useEffect(() => {
    if (PENDING_INVITE_CLEAR_KINDS.includes(statusKind)) clearPendingInvite()
  }, [statusKind])
}
