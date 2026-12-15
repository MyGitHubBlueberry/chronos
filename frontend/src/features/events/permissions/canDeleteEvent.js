export const canDeleteEvent = (calendar, event, sessionUserId) =>
  event.calendarId === calendar.id &&
  !calendar.isReadOnly &&
  (calendar.isOwner ||
    calendar.permissions.canDeleteEvents ||
    (calendar.isMember && Boolean(sessionUserId) && event.authorId === sessionUserId))
