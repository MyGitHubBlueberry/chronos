import { StatusCodes } from 'http-status-codes'
import { COLOR_PRESETS } from '../../shared/ui/ColorSwatchField/colorPresets.constants.js'

export const MAIN_CALENDAR_HIDE_MESSAGE = 'The main calendar cannot be hidden.'

export const CALENDAR_ERROR_KEYS = Object.freeze({
  network: 'errors.network',
  mainCalendarCannotBeHidden: 'errors.mainCalendarCannotBeHidden',
  invalid: 'errors.invalid',
  forbidden: 'errors.forbidden',
  notFound: 'errors.notFound',
  unknown: 'errors.unknown',
})

export const CALENDAR_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: CALENDAR_ERROR_KEYS.invalid,
  [StatusCodes.FORBIDDEN]: CALENDAR_ERROR_KEYS.forbidden,
  [StatusCodes.NOT_FOUND]: CALENDAR_ERROR_KEYS.notFound,
})

export const CALENDAR_TITLE_MAX_LENGTH = 32

export const CALENDAR_DESCRIPTION_LINE_BREAK_PATTERN = /\r\n?|\n/

export const NEW_CALENDAR_FIELDS = Object.freeze({
  title: 'title',
  description: 'description',
  color: 'color',
})

export const CALENDAR_FIELD_ERROR_KEYS = Object.freeze({
  titleRequired: 'errors.titleRequired',
  titleTooLong: 'errors.titleTooLong',
  colorInvalid: 'errors.colorInvalid',
})

export const CALENDAR_COLORS = COLOR_PRESETS

export const CALENDAR_DEFAULT_COLOR = CALENDAR_COLORS[0].value

export const CALENDAR_FALLBACK_ACCENT = 'var(--color-border-strong)'

export const CALENDAR_FILTERS = Object.freeze({
  query: 'query',
  favoritesOnly: 'favoritesOnly',
  showHidden: 'showHidden',
  showArchived: 'showArchived',
})

export const CALENDARS_FILTER_PARAMS = Object.freeze({
  [CALENDAR_FILTERS.query]: 'q',
  [CALENDAR_FILTERS.favoritesOnly]: 'favorites',
  [CALENDAR_FILTERS.showHidden]: 'hidden',
  [CALENDAR_FILTERS.showArchived]: 'archived',
})

export const CALENDARS_FILTER_PARAM_ON = '1'

export const CALENDAR_TOGGLE_FILTERS = Object.freeze([
  CALENDAR_FILTERS.favoritesOnly,
  CALENDAR_FILTERS.showHidden,
  CALENDAR_FILTERS.showArchived,
])

export const CALENDAR_ELEMENT_ID_PREFIXES = Object.freeze({
  link: 'calendar-link-',
  favorite: 'calendar-favorite-',
  hide: 'calendar-hide-',
})

export const CALENDARS_EMPTY_HEADING_ID = 'calendars-empty-heading'

export const CALENDAR_NOTICE_TONES = Object.freeze({
  info: 'info',
  error: 'error',
})

export const CALENDAR_NOTICE_KEYS = Object.freeze({
  hidden: 'notices.hidden',
  created: 'notices.created',
  deleted: 'notices.deleted',
  left: 'notices.left',
  joined: 'notices.joined',
  joinedUntitled: 'notices.joinedUntitled',
  attending: 'notices.attending',
  attendingEvent: 'notices.attendingEvent',
  attendingUntitled: 'notices.attendingUntitled',
  declined: 'notices.declined',
  declinedEvent: 'notices.declinedEvent',
  declinedUntitled: 'notices.declinedUntitled',
})

export const CALENDARS_LOCATION_NOTICE_KEY = 'notice'

export const CALENDARS_LOCATION_NOTICE_DELAY_MS = 100

export const CALENDARS_RESULTS_ANNOUNCE_DELAY_MS = 500
