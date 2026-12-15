import { PERMISSION_KEYS } from '../calendarSettings.constants.js'

export const toMemberPermissionsPayload = (patch) =>
  Object.fromEntries(
    Object.entries(patch)
      .filter(([name, value]) => Object.hasOwn(PERMISSION_KEYS, name) && typeof value === 'boolean')
      .map(([name, value]) => [PERMISSION_KEYS[name], value]),
  )
