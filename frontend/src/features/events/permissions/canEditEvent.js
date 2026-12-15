export const canEditEvent = (calendar, event, sessionUserId) =>
  event.calendarId === calendar.id &&
  !calendar.isReadOnly &&
  (calendar.isOwner ||
    calendar.permissions.canEditEvents ||
    (calendar.isMember && Boolean(sessionUserId) && event.authorId === sessionUserId))
