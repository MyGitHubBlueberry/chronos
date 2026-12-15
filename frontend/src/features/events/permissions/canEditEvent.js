export const canEditEvent = (calendar, event, sessionUserId) =>
  !calendar.isReadOnly &&
  (calendar.isOwner ||
    calendar.permissions.canEditEvents ||
    (calendar.isMember && Boolean(sessionUserId) && event.authorId === sessionUserId))
