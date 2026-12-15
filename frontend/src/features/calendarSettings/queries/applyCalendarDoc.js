export const applyCalendarDoc = (calendar, doc) => ({
  ...calendar,
  title: doc.title,
  description: doc.description ?? '',
  color: doc.color || null,
  displayColor: calendar.preferenceColor ?? (doc.color || null),
})

export const applyArchiveDoc = (calendar, doc) => {
  const isArchived = doc.is_archived === true

  return {
    ...calendar,
    isArchived,
    ...(Object.hasOwn(calendar, 'isReadOnly') ? { isReadOnly: isArchived || calendar.isHoliday } : {}),
  }
}
