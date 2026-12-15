import { INVITE_STATUSES, INVITE_TYPES, JOIN_LINK_PATH } from '../calendarSettings.constants.js'
import { isRecord } from './isRecord.js'

export const toInviteViewModel = (raw, now = Date.now()) => {
  const isJoinLink = raw.type === INVITE_TYPES.joinLink
  const invitedUser = isRecord(raw.invited_user) ? raw.invited_user : null
  const expiresAt = raw.expires_at ?? null
  const isLive = isJoinLink || raw.status === INVITE_STATUSES.pending
  const isExpired = raw.status === INVITE_STATUSES.expired || (isLive && expiresAt !== null && Date.parse(expiresAt) <= now)
  const token = raw.token ?? null

  return {
    id: raw._id,
    calendarId: raw.calendar,
    type: raw.type,
    isJoinLink,
    status: raw.status ?? null,
    isPending: !isJoinLink && raw.status === INVITE_STATUSES.pending && !isExpired,
    isExpired,
    invitedUserId: invitedUser?._id ?? raw.invited_user ?? null,
    invitedName: invitedUser?.display_name ?? null,
    invitedEmail: raw.invited_email ?? null,
    eventId: raw.event ?? null,
    createdBy: raw.created_by ?? null,
    createdAt: raw.created_at ?? null,
    expiresAt,
    token,
    joinPath: isJoinLink && token ? JOIN_LINK_PATH(token) : null,
  }
}
