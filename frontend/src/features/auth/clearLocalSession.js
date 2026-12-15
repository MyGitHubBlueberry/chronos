import { clearSession } from '../../shared/api/index.js'
import { resetQueryCache } from '../../shared/query/index.js'
import { clearPendingInvite } from '../invites/pendingInvite.js'

export const clearLocalSession = async () => {
  clearSession()
  clearPendingInvite()
  await resetQueryCache()
}
