import { CALENDAR_FALLBACK_TIME_ZONE } from '../events.constants.js'
import { resolveCalendarPermissions } from '../permissions/resolveCalendarPermissions.js'

export const toCalendarDetailViewModel = (calendar, preferences, sessionUserId) => {
  const isOwner = Boolean(sessionUserId) && calendar.owner === sessionUserId
  const isMember = isOwner || Boolean(sessionUserId && calendar.members?.some((item) => item.user === sessionUserId))
  const isHoliday = calendar.is_holiday === true
  const isArchived = calendar.is_archived === true
  const preferenceColor = preferences?.color || null

  return {
    id: calendar._id,
    title: calendar.title,
    description: calendar.description ?? '',
    color: calendar.color || null,
    preferenceColor,
    displayColor: preferenceColor ?? (calendar.color || null),
    ownerId: calendar.owner,
    timeZone: calendar.timezone || CALENDAR_FALLBACK_TIME_ZONE,
    isOwner,
    isMember,
    isDefault: calendar.is_default === true,
    isHoliday,
    isArchived,
    isReadOnly: isHoliday || isArchived,
    isHidden: preferences?.is_hidden === true,
    isMuted: preferences?.is_muted === true,
    isFavorited: preferences?.is_favorited === true,
    membersCount: (calendar.members?.length ?? 0) + 1,
    permissions: resolveCalendarPermissions(calendar, sessionUserId),
  }
}
