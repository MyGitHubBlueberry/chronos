import { redirect } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { clearSession } from '../../../shared/api/index.js'
import { logout } from '../api.js'

export const logoutAction = async () => {
  await logout().catch(() => null)
  clearSession()

  return redirect(ROUTES.login)
}
