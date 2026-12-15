export const CALENDAR_PAGE_LIMIT = 100

export const FIRST_PAGE = 1

export const CALENDAR_API_PATHS = Object.freeze({
  list: '/calendar',
  create: '/calendar/create',
  preferences: (id) => `/calendar/${encodeURIComponent(id)}/preferences`,
})

export const CALENDAR_PREFERENCE_FIELDS = Object.freeze({
  favorited: 'is_favorited',
  hidden: 'is_hidden',
})
