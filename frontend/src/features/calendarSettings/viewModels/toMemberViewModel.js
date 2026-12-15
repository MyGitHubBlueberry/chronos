import { PERMISSION_KEYS, PERMISSION_NAMES } from '../calendarSettings.constants.js'
import { isRecord } from './isRecord.js'

const toPermissions = (raw, isOwner) =>
  Object.fromEntries(PERMISSION_NAMES.map((name) => [name, isOwner || raw.permissions?.[PERMISSION_KEYS[name]] === true]))

export const toMemberViewModel = (raw, sessionUser) => {
  const populatedUser = isRecord(raw.user) ? raw.user : null
  const userId = populatedUser?._id ?? raw.user
  const isMe = Boolean(sessionUser?._id) && userId === sessionUser._id
  const profile = populatedUser ?? (isMe ? sessionUser : null)
  const isOwner = raw.is_owner === true

  return {
    id: raw._id ?? userId,
    userId,
    displayName: profile?.display_name ?? null,
    login: profile?.login ?? null,
    email: profile?.email ?? null,
    isOwner,
    isMe,
    permissions: toPermissions(raw, isOwner),
    permissionsUpdatedAt: raw.permissions?.updated_at ?? null,
    joinedAt: raw.joined_at ?? null,
  }
}
