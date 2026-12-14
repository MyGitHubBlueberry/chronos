export const THEME_STORAGE_KEY = 'chronos.theme'

export const THEME_ATTRIBUTE = 'data-theme'

export const THEMES = Object.freeze({
  light: 'light',
  dark: 'dark',
})

export const THEME_PREFERENCES = Object.freeze({
  system: 'system',
  light: 'light',
  dark: 'dark',
})

export const DEFAULT_THEME_PREFERENCE = THEME_PREFERENCES.system

export const THEME_PREFERENCE_VALUES = Object.values(THEME_PREFERENCES)

export const DARK_COLOR_SCHEME_QUERY = '(prefers-color-scheme: dark)'

export const THEME_COLOR_META_NAME = 'theme-color'

export const THEME_COLORS = Object.freeze({
  [THEMES.light]: '#ffffff',
  [THEMES.dark]: '#000000',
})
