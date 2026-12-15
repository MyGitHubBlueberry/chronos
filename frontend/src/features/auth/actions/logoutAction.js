import { redirect } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { clearSession } from '../../../shared/api/index.js'
import { queryClient } from '../../../shared/query/index.js'
import { clearPendingInvite } from '../../invites/pendingInvite.js'
import { logout } from '../api.js'

export const logoutAction = async () => {
  await logout().catch(() => null)
  clearSession()
  clearPendingInvite()
  await queryClient.cancelQueries()
  queryClient.clear()

  return redirect(ROUTES.login)
}
