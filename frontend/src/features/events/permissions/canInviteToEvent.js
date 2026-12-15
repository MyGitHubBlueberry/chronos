export const canInviteToEvent = (calendar, event) =>
  event.calendarId === calendar.id && !calendar.isReadOnly && (calendar.isOwner || calendar.permissions.canInviteUsers)
