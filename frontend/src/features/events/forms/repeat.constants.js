import { RECURRENCE_END_MODES, RECURRENCE_FREQUENCIES, RECURRENCE_MODES, RECURRENCE_ORDINALS } from '../events.constants.js'
import { EVENT_FORM_FIELDS } from './eventForm.constants.js'

export const UTC_TIME_ZONE = 'UTC'

export const REPEAT_FREQUENCY_OPTIONS = Object.freeze([
  RECURRENCE_FREQUENCIES.daily,
  RECURRENCE_FREQUENCIES.weekly,
  RECURRENCE_FREQUENCIES.monthly,
  RECURRENCE_FREQUENCIES.yearly,
])

export const REPEAT_PATTERN_FREQUENCIES = Object.freeze([RECURRENCE_FREQUENCIES.monthly, RECURRENCE_FREQUENCIES.yearly])

export const REPEAT_PLURAL_FALLBACK_COUNT = 2

export const REPEAT_SUMMARY_ANNOUNCE_DELAY_MS = 700

export const REPEAT_END_OPTIONS = Object.freeze([
  RECURRENCE_END_MODES.never,
  RECURRENCE_END_MODES.until,
  RECURRENCE_END_MODES.count,
])

export const REPEAT_INTERVAL_LIMITS = Object.freeze({ min: 1, max: 99 })

export const REPEAT_COUNT_LIMITS = Object.freeze({ min: 1, max: 999 })

export const REPEAT_LIMITS_BY_FIELD = Object.freeze({
  [EVENT_FORM_FIELDS.repeatInterval]: REPEAT_INTERVAL_LIMITS,
  [EVENT_FORM_FIELDS.repeatCount]: REPEAT_COUNT_LIMITS,
})

export const WHOLE_NUMBER_PATTERN = /^\d+$/

export const REPEAT_PATTERN_MODES = Object.freeze({
  dayOfMonth: RECURRENCE_MODES.dayOfMonth,
  lastDay: 'last_day',
  date: RECURRENCE_MODES.date,
  weekdayOrdinal: RECURRENCE_MODES.weekdayOrdinal,
})

export const REPEAT_PATTERN_ORDINAL_SEPARATOR = ':'

export const REPEAT_LAST_ORDINAL = RECURRENCE_ORDINALS.at(-1)

export const REPEAT_REGULAR_ORDINALS = Object.freeze(RECURRENCE_ORDINALS.slice(0, 4))

export const REPEAT_ORDINAL_WINDOW_DAYS = 7

export const WEEKDAYS_IN_DISPLAY_ORDER = Object.freeze([1, 2, 3, 4, 5, 6, 0])

export const REPEAT_DEFAULT_VALUES = Object.freeze({
  [EVENT_FORM_FIELDS.repeatFrequency]: RECURRENCE_FREQUENCIES.weekly,
  [EVENT_FORM_FIELDS.repeatInterval]: '1',
  [EVENT_FORM_FIELDS.repeatWeekdays]: Object.freeze([]),
  [EVENT_FORM_FIELDS.repeatMonthlyMode]: REPEAT_PATTERN_MODES.dayOfMonth,
  [EVENT_FORM_FIELDS.repeatYearlyMode]: REPEAT_PATTERN_MODES.date,
  [EVENT_FORM_FIELDS.repeatEnd]: RECURRENCE_END_MODES.never,
  [EVENT_FORM_FIELDS.repeatUntil]: '',
  [EVENT_FORM_FIELDS.repeatCount]: '10',
})

export const EVENT_REPEAT_FIELDS = Object.freeze([
  EVENT_FORM_FIELDS.repeat,
  EVENT_FORM_FIELDS.repeatFrequency,
  EVENT_FORM_FIELDS.repeatInterval,
  EVENT_FORM_FIELDS.repeatWeekdays,
  EVENT_FORM_FIELDS.repeatMonthlyMode,
  EVENT_FORM_FIELDS.repeatYearlyMode,
  EVENT_FORM_FIELDS.repeatEnd,
  EVENT_FORM_FIELDS.repeatUntil,
  EVENT_FORM_FIELDS.repeatCount,
])

export const REPEAT_DATE_DEPENDENT_FIELDS = Object.freeze([EVENT_FORM_FIELDS.repeat, EVENT_FORM_FIELDS.repeatUntil])

export const REPEAT_DEPENDENT_FIELDS = Object.freeze({
  [EVENT_FORM_FIELDS.repeat]: EVENT_REPEAT_FIELDS,
  [EVENT_FORM_FIELDS.repeatEnd]: Object.freeze([EVENT_FORM_FIELDS.repeatUntil, EVENT_FORM_FIELDS.repeatCount]),
})

export const REPEAT_ERROR_KEYS = Object.freeze({
  intervalInvalid: 'form.repeat.errors.intervalInvalid',
  countInvalid: 'form.repeat.errors.countInvalid',
  untilRequired: 'form.repeat.errors.untilRequired',
  untilBeforeStart: 'form.repeat.errors.untilBeforeStart',
})

export const REPEAT_HINT_KEYS = Object.freeze({
  monthlySkip: 'form.repeat.hints.monthlySkip',
  yearlyLeapDay: 'form.repeat.hints.yearlyLeapDay',
})

export const REPEAT_ANCHOR_HINT_KEYS = Object.freeze({
  weeklyMany: 'form.repeatAnchor.weeklyMany',
  monthlyLastDay: 'form.repeatAnchor.monthlyLastDay',
  ordinalMonthly: 'form.repeatAnchor.ordinalMonthly',
  ordinalYearly: 'form.repeatAnchor.ordinalYearly',
})

export const REPEAT_UNIT_KEYS = Object.freeze({
  [RECURRENCE_FREQUENCIES.daily]: 'form.repeat.units.daily',
  [RECURRENCE_FREQUENCIES.weekly]: 'form.repeat.units.weekly',
  [RECURRENCE_FREQUENCIES.monthly]: 'form.repeat.units.monthly',
  [RECURRENCE_FREQUENCIES.yearly]: 'form.repeat.units.yearly',
})

export const REPEAT_END_LABEL_KEYS = Object.freeze({
  [RECURRENCE_END_MODES.never]: 'form.repeat.endModes.never',
  [RECURRENCE_END_MODES.until]: 'form.repeat.endModes.until',
  [RECURRENCE_END_MODES.count]: 'form.repeat.endModes.count',
})

export const REPEAT_ORDINAL_LABEL_KEYS = Object.freeze(
  Object.fromEntries(RECURRENCE_ORDINALS.map((ordinal) => [ordinal, `form.repeat.ordinals.${ordinal}`])),
)

export const REPEAT_PATTERN_LABEL_KEYS = Object.freeze({
  [RECURRENCE_FREQUENCIES.monthly]: Object.freeze({
    [REPEAT_PATTERN_MODES.dayOfMonth]: 'form.repeat.patterns.monthly.dayOfMonth',
    [REPEAT_PATTERN_MODES.lastDay]: 'form.repeat.patterns.monthly.lastDay',
    [REPEAT_PATTERN_MODES.weekdayOrdinal]: 'form.repeat.patterns.monthly.weekdayOrdinal',
  }),
  [RECURRENCE_FREQUENCIES.yearly]: Object.freeze({
    [REPEAT_PATTERN_MODES.date]: 'form.repeat.patterns.yearly.date',
    [REPEAT_PATTERN_MODES.weekdayOrdinal]: 'form.repeat.patterns.yearly.weekdayOrdinal',
  }),
})

export const REFERENCE_SUNDAY = Object.freeze({ year: 2023, monthIndex: 0, day: 1 })

export const REFERENCE_MONTH_DAY = 15

export const LAST_MILLISECOND_OF_DAY = Object.freeze({ hours: 23, minutes: 59, seconds: 59, milliseconds: 999 })

export const LEAP_DAY = Object.freeze({ month: 2, day: 29 })

export const REFERENCE_LEAP_YEAR = 2024
