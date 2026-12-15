export const isInviteCalendarMember = (calendars, preview) =>
  !preview.isEventInvite && Boolean(preview.calendarId) && (calendars ?? []).some(({ id }) => id === preview.calendarId)
