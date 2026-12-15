import { PROFILE_FIELD_ORDER } from './settings.constants.js'

export const toProfileChanges = (values, user) =>
  Object.fromEntries(
    PROFILE_FIELD_ORDER.map((field) => [field, String(values[field] ?? '')]).filter(
      ([field, value]) => value.trim() !== (user[field] ?? ''),
    ),
  )
