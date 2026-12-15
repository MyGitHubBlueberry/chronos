export const WEEK_STARTS_ON = 1

export const DAYS_IN_WEEK = 7

export const MONTHS_IN_YEAR = 12

export const ISO_WEEK_THURSDAY = 4

export const WEEK_MIDDLE_DAY_INDEX = 3

export const DATE_UNITS = Object.freeze({
  day: 'day',
  week: 'week',
  month: 'month',
  year: 'year',
})

export const MINUTES_PER_HOUR = 60

export const MINUTES_PER_DAY = 1440

export const HOURS_PER_DAY = 24

export const MS_PER_HOUR = 3_600_000

export const MS_PER_DAY = 86_400_000

export const TIMELINE_MIN_EVENT_MINUTES = 45

export const TIMELINE_SHORT_EVENT_MINUTES = 60

export const TIMELINE_NOW_CONTEXT_MINUTES = 60

export const TIMELINE_EVENT_CONTEXT_MINUTES = 30

export const TIMELINE_DEFAULT_SCROLL_MINUTES = 480

export const TIMELINE_MORE_KEY_PREFIX = 'more:'

export const DAY_KEY_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/

export const DAY_KEY_PAD_LENGTH = 2

export const YEAR_KEY_PAD_LENGTH = 4

export const MIN_DAY_KEY_YEAR = 1970

export const MAX_DAY_KEY_YEAR = 2100

export const MS_PER_MINUTE = 60_000

export const TIME_KEY_PATTERN = /^([01]\d|2[0-3]):([0-5]\d)$/

export const LAST_HOUR_OF_DAY = HOURS_PER_DAY - 1
