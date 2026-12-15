import { readPendingInvite } from './pendingInvite.js'
import { readInviteHash } from './readInviteToken.js'

export const readInviteEntry = (hash) => {
  const { hasToken, token } = readInviteHash(hash)

  return { hashToken: token, token: hasToken ? token : readPendingInvite() }
}
