export const canCreateEvents = (calendar) => !calendar.isReadOnly && (calendar.isOwner || calendar.permissions.canCreateEvents)
