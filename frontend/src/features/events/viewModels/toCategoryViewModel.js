export const toCategoryViewModel = (raw) => ({
  id: raw._id,
  calendarId: raw.calendar,
  title: raw.title,
  color: raw.color || null,
})
