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
  hour: { hour: 'numeric', timeZone: 'UTC' },
  weekdayUtc: { weekday: 'long', timeZone: 'UTC' },
  monthDayUtc: { month: 'long', day: 'numeric', timeZone: 'UTC' },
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

export const CALENDAR_VIEW_MODES = Object.freeze({
  agenda: 'agenda',
  timeline: 'timeline',
})

export const CALENDAR_VIEW_MODE_VALUES = Object.freeze(Object.values(CALENDAR_VIEW_MODES))

export const DEFAULT_CALENDAR_VIEW_MODE = CALENDAR_VIEW_MODES.agenda

export const CALENDAR_VIEW_MODE_LABEL_KEYS = Object.freeze({
  [CALENDAR_VIEW_MODES.agenda]: 'dayView.agenda',
  [CALENDAR_VIEW_MODES.timeline]: 'dayView.timeline',
})

export const TIMELINE_COLUMN_MIN_WIDTH_PX = 140

export const TIMELINE_MIN_COLUMNS = 2

export const TIMELINE_MAX_COLUMNS = 4

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const TIMELINE_STYLE_PROPERTIES = Object.freeze({
  eventColor: '--event-color',
  top: '--block-top',
  height: '--block-height',
  column: '--block-column',
  columns: '--block-columns',
  now: '--now-minutes',
})

export const TIMELINE_CLOSED_PEEK = Object.freeze({ keys: Object.freeze([]), isGroup: false, isOpen: false })

export const EVENT_TOAST_ATTRIBUTE = 'data-event-toast'

export const EVENT_TOAST_BLOCK_SIZE_PROPERTY = '--event-toast-block-size'
