import { StatusCodes } from 'http-status-codes'
import { KEY_CODES, KEYS } from '../../shared/keyboard/keys.constants.js'
import { HOUR_CYCLES } from '../../shared/timeFormat/timeFormat.constants.js'
import { DATE_UNITS } from './dates/dates.constants.js'

export const EVENT_FALLBACK_COLOR = 'var(--color-border-strong)'

export const DATE_FORMATS = Object.freeze({
  month: { month: 'long', year: 'numeric' },
  monthRange: { month: 'short', year: 'numeric' },
  year: { year: 'numeric' },
  weekRange: { month: 'long', day: 'numeric', year: 'numeric' },
  weekdayShort: { weekday: 'short' },
  weekdayNarrow: { weekday: 'narrow' },
  weekdayLong: { weekday: 'long' },
  monthName: { month: 'long' },
  dayNumber: { day: 'numeric' },
  dayFull: { weekday: 'long', month: 'long', day: 'numeric' },
  dayFullWithYear: { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' },
  time: { hour: 'numeric', minute: '2-digit' },
  dateTime: { month: 'short', day: 'numeric', hour: 'numeric', minute: '2-digit' },
  dateShort: { month: 'short', day: 'numeric' },
  weekdayDate: { weekday: 'short', month: 'short', day: 'numeric' },
  hour: { hour: 'numeric', timeZone: 'UTC' },
  weekdayUtc: { weekday: 'long', timeZone: 'UTC' },
  monthDayUtc: { month: 'long', day: 'numeric', timeZone: 'UTC' },
})

export const DATE_FORMAT_OVERRIDES_BY_HOUR_CYCLE = Object.freeze({
  [HOUR_CYCLES.h23]: Object.freeze({
    hour: { hour: '2-digit', minute: '2-digit', timeZone: 'UTC' },
  }),
})

export const WEEK_STRIP_KEYS = Object.freeze({
  previous: KEYS.arrowLeft,
  next: KEYS.arrowRight,
  first: KEYS.home,
  last: KEYS.end,
})

export const CALENDAR_GRID_KEYS = Object.freeze({
  left: KEYS.arrowLeft,
  right: KEYS.arrowRight,
  up: KEYS.arrowUp,
  down: KEYS.arrowDown,
  home: KEYS.home,
  end: KEYS.end,
  enter: KEYS.enter,
  space: KEYS.space,
})

export const CALENDAR_GRID_JUMP_KEYS = Object.freeze([CALENDAR_GRID_KEYS.home, CALENDAR_GRID_KEYS.end])

export const EMPTY_CALENDAR_PERIOD = Object.freeze({ days: [], weekEvents: [], eventDayKeys: new Set(), dayEvents: [] })

export const RTL_DIRECTION = 'rtl'

export const CALENDAR_MISSING_STATUSES = Object.freeze([StatusCodes.FORBIDDEN, StatusCodes.NOT_FOUND])

export const RECURRENCE_LOOKUP_STALE_MS = 300_000

export const TODAY_REFRESH_INTERVAL_MS = 60_000

export const CALENDAR_VIEW_MODES = Object.freeze({
  agenda: 'agenda',
  timeline: 'timeline',
  week: 'week',
  month: 'month',
  year: 'year',
})

export const CALENDAR_VIEW_MODE_VALUES = Object.freeze(Object.values(CALENDAR_VIEW_MODES))

export const DEFAULT_CALENDAR_VIEW_MODE = CALENDAR_VIEW_MODES.agenda

export const CALENDAR_VIEW_LAYOUTS = Object.freeze({
  column: 'column',
  grid: 'grid',
})

export const CALENDAR_VIEW_MODE_CONFIG = Object.freeze({
  [CALENDAR_VIEW_MODES.agenda]: { unit: DATE_UNITS.day, layout: CALENDAR_VIEW_LAYOUTS.column, labelKey: 'viewMode.agenda' },
  [CALENDAR_VIEW_MODES.timeline]: { unit: DATE_UNITS.day, layout: CALENDAR_VIEW_LAYOUTS.column, labelKey: 'viewMode.day' },
  [CALENDAR_VIEW_MODES.week]: { unit: DATE_UNITS.week, layout: CALENDAR_VIEW_LAYOUTS.grid, labelKey: 'viewMode.week' },
  [CALENDAR_VIEW_MODES.month]: { unit: DATE_UNITS.month, layout: CALENDAR_VIEW_LAYOUTS.grid, labelKey: 'viewMode.month' },
  [CALENDAR_VIEW_MODES.year]: { unit: DATE_UNITS.year, layout: CALENDAR_VIEW_LAYOUTS.grid, labelKey: 'viewMode.year' },
})

export const CALENDAR_VIEW_UNIT_NAVIGATION_KEYS = Object.freeze({
  [DATE_UNITS.day]: { previous: 'viewMode.previousDay', next: 'viewMode.nextDay' },
  [DATE_UNITS.week]: { previous: 'week.previous', next: 'week.next' },
  [DATE_UNITS.month]: { previous: 'viewMode.previousMonth', next: 'viewMode.nextMonth' },
  [DATE_UNITS.year]: { previous: 'viewMode.previousYear', next: 'viewMode.nextYear' },
})

export const TIMELINE_COLUMN_MIN_WIDTH_PX = 140

export const TIMELINE_MIN_COLUMNS = 2

export const TIMELINE_MAX_COLUMNS = 4

export const WEEK_TIMELINE_COLUMN_OPTIONS = Object.freeze({ minWidth: 46, minColumns: 1, maxColumns: 3 })

export const DAY_TIMELINE_COLUMN_OPTIONS = Object.freeze({
  minWidth: TIMELINE_COLUMN_MIN_WIDTH_PX,
  minColumns: TIMELINE_MIN_COLUMNS,
  maxColumns: TIMELINE_MAX_COLUMNS,
})

export const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)'

export const FINE_POINTER_QUERY = '(hover: hover) and (pointer: fine)'

export const CREATE_SLOT_MINUTES = 30

export const CREATE_SHORTCUT = Object.freeze({
  key: KEYS.n,
  code: KEY_CODES.n,
  ariaKeys: KEYS.n.toUpperCase(),
})

export const TIMELINE_STYLE_PROPERTIES = Object.freeze({
  eventColor: '--event-color',
  top: '--block-top',
  height: '--block-height',
  column: '--block-column',
  columns: '--block-columns',
  now: '--now-minutes',
  laneRow: '--lane-row',
  laneStart: '--lane-start',
  laneEnd: '--lane-end',
  dayCount: '--week-day-count',
})

export const TIMELINE_CLOSED_PEEK = Object.freeze({ keys: Object.freeze([]), isGroup: false, isOpen: false })

export const EVENT_TOAST_ATTRIBUTE = 'data-event-toast'

export const EVENT_OPENER_ATTRIBUTE = 'data-event-opener'

export const VIEW_ENTRY_SELECTOR = '[role="grid"] [tabindex="0"]'

export const EVENT_TOAST_BLOCK_SIZE_PROPERTY = '--event-toast-block-size'
