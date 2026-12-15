import { INLINE_JOIN_ERROR_KINDS, INVITE_STATUS_KINDS } from './invites.constants.js'
import { toInviteErrorKind } from './toInviteErrorKind.js'
import { toInviteStatusKind } from './toInviteStatusKind.js'

export const resolveInviteStatusKind = ({ joinErrorKind, previewError, hasJoined, preview, isAlreadyMember }) => {
  if (joinErrorKind && !INLINE_JOIN_ERROR_KINDS.includes(joinErrorKind)) return toInviteStatusKind(joinErrorKind)
  if (hasJoined) return null
  if (previewError) return toInviteStatusKind(toInviteErrorKind(previewError))
  if (preview && (!preview.calendarId || preview.isEventMissing)) return INVITE_STATUS_KINDS.unavailable
  if (isAlreadyMember) return INVITE_STATUS_KINDS.alreadyMember

  return null
}
