import { INLINE_JOIN_ERROR_KINDS, INVITE_STATUS_KINDS } from './invites.constants.js'
import { toInviteErrorKind } from './toInviteErrorKind.js'
import { toInviteStatusKind } from './toInviteStatusKind.js'
import { toPreviewStatusKind } from './toPreviewStatusKind.js'

const resolveLiveKind = ({ preview, isAlreadyMember, isMembershipPending }) => {
  const kind = preview.isDateUnavailable ? INVITE_STATUS_KINDS.dateUnavailable : toPreviewStatusKind(preview.status)

  if (kind !== INVITE_STATUS_KINDS.used && kind !== null) return kind
  if (isMembershipPending) return null
  if (isAlreadyMember) return INVITE_STATUS_KINDS.alreadyMember

  return kind
}

export const resolveInviteStatusKind = ({
  responseErrorKind,
  previewError,
  hasResponded,
  preview,
  isAlreadyMember,
  isMembershipPending,
}) => {
  if (responseErrorKind && !INLINE_JOIN_ERROR_KINDS.includes(responseErrorKind)) {
    return toInviteStatusKind(responseErrorKind)
  }
  if (hasResponded) return null
  if (previewError) return toInviteStatusKind(toInviteErrorKind(previewError))
  if (!preview) return null
  if (!preview.calendarId) return INVITE_STATUS_KINDS.unavailable

  return resolveLiveKind({ preview, isAlreadyMember, isMembershipPending })
}
