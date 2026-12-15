import { PREFERENCE_COLOR_FIELD, PREFERENCE_VIEW_FIELDS } from '../calendarSettings.constants.js'

const withColor = (calendar, color) => {
  const preferenceColor = color || null

  return { ...calendar, preferenceColor, displayColor: preferenceColor ?? calendar.color }
}

export const applyPreferencesToViewModel = (calendar, patch) => {
  const { color, ...flags } = patch
  const withFlags = { ...calendar, ...Object.fromEntries(Object.entries(flags).filter(([field]) => PREFERENCE_VIEW_FIELDS.includes(field))) }

  return color === undefined ? withFlags : withColor(withFlags, color)
}

export const pickPreferencesPatch = (calendar, patch) =>
  Object.fromEntries(
    Object.keys(patch).map((field) => [field, field === PREFERENCE_COLOR_FIELD ? (calendar.preferenceColor ?? '') : calendar[field]]),
  )
