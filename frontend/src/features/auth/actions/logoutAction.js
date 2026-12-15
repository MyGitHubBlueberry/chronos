import { redirect } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { INVITE_TOKEN_PARAM } from '../../invites/invites.constants.js'
import { savePendingInvite } from '../../invites/pendingInvite.js'
import { isInviteToken } from '../../invites/readInviteToken.js'
import { toInviteAuthHref } from '../../invites/toInviteAuthHref.js'
import { logout } from '../api.js'
import { clearLocalSession } from '../clearLocalSession.js'

const readInviteToKeep = async (request) => {
  const formData = await request.formData().catch(() => null)
  const token = formData?.get(INVITE_TOKEN_PARAM)

  return isInviteToken(token) ? token : null
}

export const logoutAction = async ({ request }) => {
  const inviteToKeep = await readInviteToKeep(request)

  await logout().catch(() => null)
  await clearLocalSession()

  if (!inviteToKeep) return redirect(ROUTES.login)

  savePendingInvite(inviteToKeep)

  return redirect(toInviteAuthHref(ROUTES.login))
}
