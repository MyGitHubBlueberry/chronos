import { INVITE_STATUS_KINDS, INVITE_STATUS_KINDS_BY_PREVIEW_STATUS } from './invites.constants.js'
import { isJoinablePreviewStatus } from './isJoinablePreviewStatus.js'

export const toPreviewStatusKind = (status) => {
  if (isJoinablePreviewStatus(status)) return null
  if (Object.hasOwn(INVITE_STATUS_KINDS_BY_PREVIEW_STATUS, status)) return INVITE_STATUS_KINDS_BY_PREVIEW_STATUS[status]

  return INVITE_STATUS_KINDS.unavailable
}
