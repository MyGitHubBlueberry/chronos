export const TIME_FORMAT_STORAGE_KEY = 'chronos.timeFormat'

export const HOUR_CYCLES = Object.freeze({
  h12: 'h12',
  h23: 'h23',
})

export const TIME_FORMAT_PREFERENCES = Object.freeze({
  system: 'system',
  twelveHour: '12h',
  twentyFourHour: '24h',
})

export const DEFAULT_TIME_FORMAT_PREFERENCE = TIME_FORMAT_PREFERENCES.system

export const TIME_FORMAT_PREFERENCE_VALUES = Object.values(TIME_FORMAT_PREFERENCES)

export const HOUR_CYCLES_BY_PREFERENCE = Object.freeze({
  [TIME_FORMAT_PREFERENCES.twelveHour]: HOUR_CYCLES.h12,
  [TIME_FORMAT_PREFERENCES.twentyFourHour]: HOUR_CYCLES.h23,
})

export const SYSTEM_HOUR_CYCLE_PROBE_OPTIONS = Object.freeze({ hour: 'numeric' })

export const TWELVE_HOUR_CYCLES = Object.freeze(['h11', 'h12'])
