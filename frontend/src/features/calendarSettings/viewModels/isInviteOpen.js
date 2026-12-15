import { INVITE_STATUSES } from '../calendarSettings.constants.js'

export const isInviteOpen = (invite, now) => {
  if (invite.status === INVITE_STATUSES.expired) return false

  const isUnexpired = invite.expiresAt === null || Date.parse(invite.expiresAt) > now

  return isUnexpired && (invite.isJoinLink || invite.status === INVITE_STATUSES.pending)
}
