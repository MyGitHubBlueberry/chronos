import { PENDING_INVITE_STORAGE_KEY, PENDING_INVITE_TTL_MS } from './invites.constants.js'
import { isInviteToken } from './readInviteToken.js'

const readStored = () => {
  try {
    return JSON.parse(localStorage.getItem(PENDING_INVITE_STORAGE_KEY))
  } catch {
    return null
  }
}

export const clearPendingInvite = () => localStorage.removeItem(PENDING_INVITE_STORAGE_KEY)

export const savePendingInvite = (token) =>
  localStorage.setItem(PENDING_INVITE_STORAGE_KEY, JSON.stringify({ token, expiresAt: Date.now() + PENDING_INVITE_TTL_MS }))

export const readPendingInvite = () => {
  const stored = readStored()
  const token = isInviteToken(stored?.token) && stored.expiresAt > Date.now() ? stored.token : null

  if (!token && stored) clearPendingInvite()

  return token
}

export const hasPendingInvite = () => readPendingInvite() !== null
