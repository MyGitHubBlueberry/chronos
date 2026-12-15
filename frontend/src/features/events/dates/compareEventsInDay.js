export const compareEventsInDay = (a, b) =>
  Number(b.isAllDay) - Number(a.isAllDay) || a.start - b.start || a.title.localeCompare(b.title) || a.key.localeCompare(b.key)
