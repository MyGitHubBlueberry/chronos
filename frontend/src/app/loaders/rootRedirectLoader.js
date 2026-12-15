import { redirect } from 'react-router'
import { hasSession } from '../../shared/api/index.js'
import { readInviteToken } from '../../features/invites/readInviteToken.js'
import { toInviteHref } from '../../features/invites/toInviteHref.js'
import { ROUTES } from '../routes.constants.js'

const readInviteEmailToken = () =>
  window.location.pathname === ROUTES.root ? readInviteToken(window.location.hash) : null

export const rootRedirectLoader = () => {
  const inviteToken = readInviteEmailToken()

  if (inviteToken) return redirect(toInviteHref(inviteToken))

  return redirect(hasSession() ? ROUTES.calendars : ROUTES.login)
}
