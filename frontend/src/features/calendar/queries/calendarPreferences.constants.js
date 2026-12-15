import { CALENDAR_PREFERENCE_FIELDS } from '../calendarApi.constants.js'

export const CALENDAR_PREFERENCE_VIEW_KEYS = Object.freeze({
  [CALENDAR_PREFERENCE_FIELDS.favorited]: 'isFavorited',
  [CALENDAR_PREFERENCE_FIELDS.hidden]: 'isHidden',
})

export const SETTLED_FULFILLED = 'fulfilled'
