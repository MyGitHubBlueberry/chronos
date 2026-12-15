import { redirect } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { clearSession } from '../../../shared/api/index.js'
import { resetQueryCache } from '../../../shared/query/index.js'
import { INVITE_TOKEN_PARAM } from '../../invites/invites.constants.js'
import { clearPendingInvite, savePendingInvite } from '../../invites/pendingInvite.js'
import { isInviteToken } from '../../invites/readInviteToken.js'
import { toInviteAuthHref } from '../../invites/toInviteAuthHref.js'
import { logout } from '../api.js'

const readInviteToKeep = async (request) => {
  const formData = await request.formData().catch(() => null)
  const token = formData?.get(INVITE_TOKEN_PARAM)

  return isInviteToken(token) ? token : null
}

export const logoutAction = async ({ request }) => {
  const inviteToKeep = await readInviteToKeep(request)

  await logout().catch(() => null)
  clearSession()
  clearPendingInvite()
  await resetQueryCache()

  if (!inviteToKeep) return redirect(ROUTES.login)

  savePendingInvite(inviteToKeep)

  return redirect(toInviteAuthHref(ROUTES.login))
}
