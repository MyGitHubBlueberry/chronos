import { PREFERENCE_FIELDS } from '../calendarSettings.constants.js'

export const toPreferencesPayload = (patch) =>
  Object.fromEntries(
    Object.entries(patch)
      .filter(([name, value]) => Object.hasOwn(PREFERENCE_FIELDS, name) && value !== undefined)
      .map(([name, value]) => [PREFERENCE_FIELDS[name], value]),
  )
