export const resolveEventColor = (event, { categories = [], calendarColor = null } = {}) =>
  event.color ?? categories.find((category) => category.id === event.categoryId)?.color ?? calendarColor
