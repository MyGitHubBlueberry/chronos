import { toDescriptionPreview } from './toDescriptionPreview.js'

export const toCalendarViewModel = (calendar, preferences, sessionUserId) => {
  const preferenceColor = preferences?.color || null

  return {
    id: calendar._id,
    title: calendar.title,
    description: calendar.description ?? '',
    descriptionPreview: toDescriptionPreview(calendar.description),
    color: calendar.color || null,
    isOwner: Boolean(sessionUserId) && calendar.owner === sessionUserId,
    isDefault: calendar.is_default === true,
    isHoliday: calendar.is_holiday === true,
    isArchived: calendar.is_archived === true,
    isFavorited: preferences?.is_favorited === true,
    isHidden: preferences?.is_hidden === true,
    isMuted: preferences?.is_muted === true,
    preferenceColor,
    displayColor: preferenceColor ?? (calendar.color || null),
    membersCount: (calendar.members?.length ?? 0) + 1,
  }
}
