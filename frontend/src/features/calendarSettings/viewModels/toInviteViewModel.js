import { INVITE_STATUSES, INVITE_TYPES, JOIN_LINK_PATH } from '../calendarSettings.constants.js'
import { isRecord } from './isRecord.js'

export const toInviteViewModel = (raw, now = Date.now()) => {
  const isJoinLink = raw.type === INVITE_TYPES.joinLink
  const invitedUser = isRecord(raw.invited_user) ? raw.invited_user : null
  const expiresAt = raw.expires_at ?? null
  const isLive = isJoinLink || raw.status === INVITE_STATUSES.pending
  const isExpired = raw.status === INVITE_STATUSES.expired || (isLive && expiresAt !== null && Date.parse(expiresAt) <= now)
  const token = raw.token ?? null
  const populatedEvent = isRecord(raw.event) ? raw.event : null
  const eventTitle = typeof populatedEvent?.title === 'string' && populatedEvent.title.trim() !== '' ? populatedEvent.title : null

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
    eventId: populatedEvent?._id ?? (typeof raw.event === 'string' ? raw.event : null),
    eventTitle,
    occurrenceStart: raw.occurrence_start_at ?? null,
    isAllDay: populatedEvent?.is_all_day === true,
    createdBy: raw.created_by ?? null,
    createdAt: raw.created_at ?? null,
    expiresAt,
    token,
    joinPath: isJoinLink && token ? JOIN_LINK_PATH(token) : null,
  }
}
