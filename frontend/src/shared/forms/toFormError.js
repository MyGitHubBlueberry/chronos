import { StatusCodes } from 'http-status-codes'
import { NetworkError } from '../api/index.js'
import { FORM_ERROR_KEYS, UNREACHABLE_SERVER_STATUSES } from './forms.constants.js'

const isServerUnreachable = (error) =>
  error instanceof NetworkError || UNREACHABLE_SERVER_STATUSES.includes(error.status)

export const toFormError = (error, errorKeysByStatus = {}) => {
  if (isServerUnreachable(error)) {
    return { formError: FORM_ERROR_KEYS.network, status: StatusCodes.SERVICE_UNAVAILABLE }
  }

  const mappedKey = errorKeysByStatus[error.status]
  if (mappedKey) return { formError: mappedKey, status: error.status }

  return { formError: FORM_ERROR_KEYS.unknown, status: StatusCodes.INTERNAL_SERVER_ERROR }
}
