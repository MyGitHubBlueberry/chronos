import { StatusCodes } from 'http-status-codes'

export const EVENT_FALLBACK_COLOR = 'var(--color-border-strong)'

export const DATE_FORMATS = Object.freeze({
  month: { month: 'long', year: 'numeric' },
  monthRange: { month: 'short', year: 'numeric' },
  weekRange: { month: 'long', day: 'numeric', year: 'numeric' },
  weekdayShort: { weekday: 'short' },
  dayNumber: { day: 'numeric' },
  dayFull: { weekday: 'long', month: 'long', day: 'numeric' },
  time: { hour: 'numeric', minute: '2-digit' },
  dateTime: { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' },
  dateShort: { month: 'short', day: 'numeric' },
})

export const WEEK_STRIP_KEYS = Object.freeze({
  previous: 'ArrowLeft',
  next: 'ArrowRight',
  first: 'Home',
  last: 'End',
})

export const CALENDAR_MISSING_STATUSES = Object.freeze([StatusCodes.FORBIDDEN, StatusCodes.NOT_FOUND])

export const RECURRENCE_LOOKUP_STALE_MS = 300_000

export const TODAY_REFRESH_INTERVAL_MS = 60_000

export const REVALIDATOR_IDLE_STATE = 'idle'
