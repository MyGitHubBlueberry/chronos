export const CALENDARS_EMPTY_ACTIONS = Object.freeze({
  create: 'create',
  clearFilters: 'clearFilters',
  showAll: 'showAll',
})

export const CALENDARS_EMPTY_STATES = Object.freeze({
  noCalendars: {
    titleKey: 'empty.noCalendarsTitle',
    textKey: 'empty.noCalendarsText',
    action: CALENDARS_EMPTY_ACTIONS.create,
  },
  noMatches: {
    titleKey: 'empty.noMatchesTitle',
    textKey: 'empty.noMatchesText',
    action: CALENDARS_EMPTY_ACTIONS.clearFilters,
  },
  noFavorites: {
    titleKey: 'empty.noFavoritesTitle',
    textKey: 'empty.noFavoritesText',
    action: CALENDARS_EMPTY_ACTIONS.showAll,
  },
  favoritesFiltered: {
    titleKey: 'empty.favoritesFilteredTitle',
    textKey: 'empty.favoritesFilteredText',
    action: CALENDARS_EMPTY_ACTIONS.showAll,
  },
  noFilterMatches: {
    titleKey: 'empty.noFilterMatchesTitle',
    textKey: 'empty.noFilterMatchesText',
    action: null,
  },
})

export const CALENDARS_EMPTY_ACTION_LABEL_KEYS = Object.freeze({
  [CALENDARS_EMPTY_ACTIONS.create]: 'newCalendar',
  [CALENDARS_EMPTY_ACTIONS.clearFilters]: 'empty.clearFilters',
  [CALENDARS_EMPTY_ACTIONS.showAll]: 'empty.showAll',
})
