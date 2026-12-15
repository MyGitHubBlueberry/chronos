import { CALENDARS_EMPTY_STATES } from './CalendarsResults.constants.js'

export const getCalendarsEmptyState = ({ calendars, groups, filters }) => {
  if (calendars.length === 0) return CALENDARS_EMPTY_STATES.noCalendars
  if (groups.favorites.length > 0 || groups.others.length > 0) return null
  if (filters.query.trim()) return CALENDARS_EMPTY_STATES.noMatches

  if (filters.favoritesOnly) {
    return calendars.some((calendar) => calendar.isFavorited)
      ? CALENDARS_EMPTY_STATES.favoritesFiltered
      : CALENDARS_EMPTY_STATES.noFavorites
  }

  return CALENDARS_EMPTY_STATES.noFilterMatches
}
