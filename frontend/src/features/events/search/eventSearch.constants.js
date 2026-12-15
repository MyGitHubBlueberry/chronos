import { KEYS } from '../../../shared/keyboard/keys.constants.js'
import { EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'

export const EVENT_SEARCH_WINDOW_DAYS = Object.freeze({ back: 182, ahead: 183 })

export const EVENT_SEARCH_DEBOUNCE_MS = 150

export const EVENT_SEARCH_MAX_RESULTS = 50

export const EVENT_SEARCH_NOW_REFRESH_MS = 60_000

export const EVENT_SEARCH_STALE_MS = 120_000

export const EVENT_SEARCH_ANNOUNCE_DELAY_MS = 700

export const EVENT_SEARCH_WIDE_MEDIA_QUERY = '(min-width: 1024px)'

export const EVENT_SEARCH_OUTSIDE_CLICK_MAX_MOVEMENT_PX = 10

export const EVENT_SEARCH_VIEWPORT_HEIGHT_PROPERTY = '--event-search-viewport-height'

export const EVENT_SEARCH_NORMALIZATION_FORM = 'NFD'

export const EVENT_SEARCH_COMBINING_MARKS_PATTERN = /[\u0300-\u036f]/gu

export const EVENT_SEARCH_LETTER_FOLDS = Object.freeze({
  ł: 'l',
  ø: 'o',
  ß: 'ss',
  æ: 'ae',
  œ: 'oe',
  đ: 'd',
  ı: 'i',
})

export const EVENT_SEARCH_LETTER_FOLD_PATTERN = new RegExp(`[${Object.keys(EVENT_SEARCH_LETTER_FOLDS).join('')}]`, 'gu')

export const EVENT_SEARCH_TOKEN_SEPARATOR = /\s+/u

export const EVENT_SEARCH_HAYSTACK_SEPARATOR = '\n'

export const EVENT_SEARCH_STATUSES = Object.freeze({
  idle: 'idle',
  loading: 'loading',
  error: 'error',
  empty: 'empty',
  results: 'results',
})

export const EVENT_SEARCH_SECTIONS = Object.freeze({
  upcoming: 'upcoming',
  past: 'past',
})

export const EVENT_SEARCH_SECTION_LABEL_KEYS = Object.freeze({
  [EVENT_SEARCH_SECTIONS.upcoming]: 'search.sections.upcoming',
  [EVENT_SEARCH_SECTIONS.past]: 'search.sections.past',
})

export const EVENT_SEARCH_KEYS = Object.freeze({
  next: KEYS.arrowDown,
  previous: KEYS.arrowUp,
  first: KEYS.home,
  last: KEYS.end,
  escape: KEYS.escape,
  enter: KEYS.enter,
})

export const EVENT_SEARCH_RESULT_SELECTOR = `[${EVENT_KEY_ATTRIBUTE}]`

export const EVENT_SEARCH_DATE_FORMATS = Object.freeze({
  day: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  window: { month: 'short', year: 'numeric' },
})

export const EVENT_SEARCH_INPUT_ATTRIBUTES = Object.freeze({
  autoComplete: 'off',
  autoCorrect: 'off',
  spellCheck: false,
  enterKeyHint: 'search',
})

export const EVENT_SEARCH_AVAILABLE_PROPERTY = '--event-search-available'

export const EVENT_SEARCH_VIEWPORT_MARGIN_PX = 16

export const EVENT_SEARCH_MIN_PANEL_PX = 240
