import { StatusCodes } from 'http-status-codes'
import { NetworkError } from '../../shared/api/index.js'
import {
  NOTIFICATION_ERROR_KEYS,
  NOTIFICATION_ERROR_KEYS_BY_CODE,
  NOTIFICATION_ERROR_KEYS_BY_FORBIDDEN_MESSAGE,
  NOTIFICATION_ERROR_KEYS_BY_STATUS,
} from './notifications.constants.js'

export const toNotificationErrorKey = (error) => {
  if (error instanceof NetworkError) return NOTIFICATION_ERROR_KEYS.network

  const forbiddenKey =
    error?.status === StatusCodes.FORBIDDEN && Object.hasOwn(NOTIFICATION_ERROR_KEYS_BY_FORBIDDEN_MESSAGE, error.message)
      ? NOTIFICATION_ERROR_KEYS_BY_FORBIDDEN_MESSAGE[error.message]
      : undefined

  return (
    NOTIFICATION_ERROR_KEYS_BY_CODE[error?.code] ??
    forbiddenKey ??
    NOTIFICATION_ERROR_KEYS_BY_STATUS[error?.status] ??
    NOTIFICATION_ERROR_KEYS.unknown
  )
}
