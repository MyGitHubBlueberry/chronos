export const calendarSettingsKeys = Object.freeze({
  calendar: (calendarId) => ['calendarSettings', calendarId],
  members: (calendarId) => ['calendarSettings', calendarId, 'members'],
  invites: (calendarId, eventId) =>
    eventId ? ['calendarSettings', calendarId, 'invites', eventId] : ['calendarSettings', calendarId, 'invites'],
})

export const calendarSettingsMutationKeys = Object.freeze({
  updateCalendar: ['calendarSettings', 'updateCalendar'],
  archive: ['calendarSettings', 'archive'],
  unarchive: ['calendarSettings', 'unarchive'],
  deleteCalendar: ['calendarSettings', 'deleteCalendar'],
  leave: ['calendarSettings', 'leave'],
  updateMemberPermissions: ['calendarSettings', 'updateMemberPermissions'],
  removeMember: ['calendarSettings', 'removeMember'],
  createInvite: ['calendarSettings', 'createInvite'],
  revokeInvite: ['calendarSettings', 'revokeInvite'],
  updatePreferences: ['calendarSettings', 'updatePreferences'],
})
