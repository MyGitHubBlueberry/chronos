const compareCalendars = (a, b) => Number(b.isDefault) - Number(a.isDefault) || a.title.localeCompare(b.title)

const matchesQuery = (calendar, query) =>
  !query || calendar.title.toLowerCase().includes(query) || calendar.description.toLowerCase().includes(query)

export const groupCalendars = (list, { query = '', showHidden = false, showArchived = false, favoritesOnly = false } = {}) => {
  const normalizedQuery = query.trim().toLowerCase()

  const visible = list
    .filter((calendar) => (showHidden || !calendar.isHidden) && (showArchived || !calendar.isArchived))
    .filter((calendar) => matchesQuery(calendar, normalizedQuery))
    .toSorted(compareCalendars)

  return {
    favorites: visible.filter((calendar) => calendar.isFavorited),
    others: favoritesOnly ? [] : visible.filter((calendar) => !calendar.isFavorited),
  }
}
