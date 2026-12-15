import { CALENDAR_PREFERENCE_VIEW_KEYS } from './calendarPreferences.constants.js'

const isKnownField = (field) => Object.hasOwn(CALENDAR_PREFERENCE_VIEW_KEYS, field)

export const applyPreferencesPatch = (calendar, patch) => ({
  ...calendar,
  ...Object.fromEntries(
    Object.entries(patch)
      .filter(([field]) => isKnownField(field))
      .map(([field, value]) => [CALENDAR_PREFERENCE_VIEW_KEYS[field], value]),
  ),
})

export const pickPreferences = (calendar, fields) =>
  Object.fromEntries(
    fields.filter(isKnownField).map((field) => [field, calendar[CALENDAR_PREFERENCE_VIEW_KEYS[field]]]),
  )
