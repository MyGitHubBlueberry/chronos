import {
  DEFAULT_TIME_FORMAT_PREFERENCE,
  HOUR_CYCLES,
  HOUR_CYCLES_BY_PREFERENCE,
  SYSTEM_HOUR_CYCLE_PROBE_OPTIONS,
  TIME_FORMAT_PREFERENCE_VALUES,
  TIME_FORMAT_STORAGE_KEY,
  TWELVE_HOUR_CYCLES,
} from './timeFormat.constants.js'

const state = { snapshot: null, started: false, listeners: new Set() }

const normalizePreference = (value) =>
  TIME_FORMAT_PREFERENCE_VALUES.includes(value) ? value : DEFAULT_TIME_FORMAT_PREFERENCE

const readStoredPreference = () => {
  try {
    return normalizePreference(localStorage.getItem(TIME_FORMAT_STORAGE_KEY))
  } catch {
    return DEFAULT_TIME_FORMAT_PREFERENCE
  }
}

const writeStoredPreference = (preference) => {
  try {
    localStorage.setItem(TIME_FORMAT_STORAGE_KEY, preference)
  } catch {
    return
  }
}

const resolveSystemHourCycle = () => {
  const { hourCycle } = new Intl.DateTimeFormat(undefined, SYSTEM_HOUR_CYCLE_PROBE_OPTIONS).resolvedOptions()

  return TWELVE_HOUR_CYCLES.includes(hourCycle) ? HOUR_CYCLES.h12 : HOUR_CYCLES.h23
}

const resolveHourCycle = (preference) => HOUR_CYCLES_BY_PREFERENCE[preference] ?? resolveSystemHourCycle()

const createSnapshot = (preference) => ({
  preference,
  hourCycle: resolveHourCycle(preference),
})

const notify = () => state.listeners.forEach((listener) => listener())

export const getSnapshot = () => {
  state.snapshot ??= createSnapshot(readStoredPreference())
  return state.snapshot
}

export const getHourCycle = () => getSnapshot().hourCycle

const commit = (preference) => {
  const previous = getSnapshot()
  const next = createSnapshot(preference)
  if (previous.preference === next.preference && previous.hourCycle === next.hourCycle) return
  state.snapshot = next
  notify()
}

export const subscribe = (listener) => {
  state.listeners.add(listener)
  return () => state.listeners.delete(listener)
}

export const setPreference = (value) => {
  const preference = normalizePreference(value)
  writeStoredPreference(preference)
  commit(preference)
}

const handleStorage = (event) => {
  if (event.key === null || event.key === TIME_FORMAT_STORAGE_KEY) {
    commit(readStoredPreference())
  }
}

export const startTimeFormatSync = () => {
  if (state.started) return
  state.started = true
  window.addEventListener('storage', handleStorage)
}
