export const canDeleteEvent = (calendar, event, sessionUserId) =>
  !calendar.isReadOnly &&
  (calendar.isOwner ||
    calendar.permissions.canDeleteEvents ||
    (calendar.isMember && Boolean(sessionUserId) && event.authorId === sessionUserId))
