import { StatusCodes } from 'http-status-codes'
import { ApiError } from '../../shared/api/index.js'
import { toFormError } from '../../shared/forms/toFormError.js'
import {
  PROFILE_FIELDS,
  SETTINGS_API_ERROR_CODES,
  SETTINGS_ERROR_KEYS,
  SETTINGS_ERROR_KEYS_BY_STATUS,
  SETTINGS_SERVER_FIELD_ERROR_KEYS,
} from './settings.constants.js'

const toServerFieldErrors = (details) =>
  Object.fromEntries(
    Object.keys(details?.fieldErrors ?? {})
      .filter((field) => SETTINGS_SERVER_FIELD_ERROR_KEYS[field])
      .map((field) => [field, SETTINGS_SERVER_FIELD_ERROR_KEYS[field]]),
  )

const toFieldResult = (error, passwordField) => {
  if (!(error instanceof ApiError)) return null

  if (passwordField && error.code === SETTINGS_API_ERROR_CODES.wrongPassword) {
    return { [passwordField]: SETTINGS_ERROR_KEYS.incorrectPassword }
  }

  if (error.status === StatusCodes.CONFLICT) return { [PROFILE_FIELDS.login]: SETTINGS_ERROR_KEYS.loginTaken }

  if (error.status !== StatusCodes.BAD_REQUEST) return null

  const fieldErrors = toServerFieldErrors(error.details)

  return Object.keys(fieldErrors).length > 0 ? fieldErrors : null
}

export const toSettingsFormResult = (error, { passwordField } = {}) => {
  const fieldErrors = toFieldResult(error, passwordField)

  if (fieldErrors) return { fieldErrors }

  return { formError: toFormError(error, SETTINGS_ERROR_KEYS_BY_STATUS).formError }
}
