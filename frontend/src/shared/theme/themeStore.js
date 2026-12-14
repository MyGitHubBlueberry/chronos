import {
  DARK_COLOR_SCHEME_QUERY,
  DEFAULT_THEME_PREFERENCE,
  THEME_ATTRIBUTE,
  THEME_COLOR_META_NAME,
  THEME_COLORS,
  THEME_PREFERENCE_VALUES,
  THEME_PREFERENCES,
  THEME_STORAGE_KEY,
  THEMES,
} from './theme.constants.js'

const state = { snapshot: null, started: false, mediaQuery: null, listeners: new Set() }

const normalizePreference = (value) =>
  THEME_PREFERENCE_VALUES.includes(value) ? value : DEFAULT_THEME_PREFERENCE

const readStoredPreference = () => {
  try {
    return normalizePreference(localStorage.getItem(THEME_STORAGE_KEY))
  } catch {
    return DEFAULT_THEME_PREFERENCE
  }
}

const writeStoredPreference = (preference) => {
  try {
    localStorage.setItem(THEME_STORAGE_KEY, preference)
  } catch {
    return
  }
}

const getColorSchemeQuery = () => window.matchMedia(DARK_COLOR_SCHEME_QUERY)

const resolveTheme = (preference) => {
  if (preference === THEME_PREFERENCES.light) return THEMES.light
  if (preference === THEME_PREFERENCES.dark) return THEMES.dark
  return getColorSchemeQuery().matches ? THEMES.dark : THEMES.light
}

const createSnapshot = (preference) => ({
  preference,
  resolvedTheme: resolveTheme(preference),
})

const applyToDocument = ({ preference, resolvedTheme }) => {
  if (preference === THEME_PREFERENCES.system) {
    document.documentElement.removeAttribute(THEME_ATTRIBUTE)
  } else {
    document.documentElement.setAttribute(THEME_ATTRIBUTE, resolvedTheme)
  }
  const meta =
    document.querySelector(`meta[name="${THEME_COLOR_META_NAME}"]`) ??
    document.head.appendChild(
      Object.assign(document.createElement('meta'), { name: THEME_COLOR_META_NAME }),
    )
  meta.content = THEME_COLORS[resolvedTheme]
}

const notify = () => state.listeners.forEach((listener) => listener())

export const getSnapshot = () => {
  state.snapshot ??= createSnapshot(readStoredPreference())
  return state.snapshot
}

const commit = (preference) => {
  const previous = getSnapshot()
  const next = createSnapshot(preference)
  applyToDocument(next)
  if (
    previous.preference === next.preference &&
    previous.resolvedTheme === next.resolvedTheme
  ) {
    return
  }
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

const handleSystemChange = () => {
  if (getSnapshot().preference === THEME_PREFERENCES.system) {
    commit(THEME_PREFERENCES.system)
  }
}

const handleStorage = (event) => {
  if (event.key === null || event.key === THEME_STORAGE_KEY) {
    commit(readStoredPreference())
  }
}

export const startThemeSync = () => {
  if (state.started) return
  state.started = true
  commit(getSnapshot().preference)
  state.mediaQuery = getColorSchemeQuery()
  state.mediaQuery.addEventListener('change', handleSystemChange)
  window.addEventListener('storage', handleStorage)
}
