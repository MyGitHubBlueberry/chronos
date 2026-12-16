import { PERMISSIONS } from '../calendarSettings.constants.js'

export const getCalendarSettingsCapabilities = (calendar) => {
  const { isOwner, isMember, isDefault, isHoliday, isArchived, permissions } = calendar
  const isActive = !isHoliday && !isArchived
  const has = (name) => isMember && (isOwner || permissions?.[name] === true)

  return {
    canViewSettings: isMember,
    canEditPreferences: isMember,
    canHide: isMember && !isDefault,
    canEditCalendar: has(PERMISSIONS.canEditCalendar),
    canViewMembers: isMember,
    canManageMembers: has(PERMISSIONS.canManageMembers),
    canListInvites: has(PERMISSIONS.canInviteUsers),
    canInvite: has(PERMISSIONS.canInviteUsers) && isActive && !isDefault,
    canViewCategories: isMember,
    canManageCategories: has(PERMISSIONS.canManageCategories),
    canArchive: isOwner && !isDefault && !isHoliday && !isArchived,
    canUnarchive: isOwner && isArchived,
    canDelete: isOwner && !isDefault && !isHoliday,
    canLeave: isMember && !isOwner,
  }
}
