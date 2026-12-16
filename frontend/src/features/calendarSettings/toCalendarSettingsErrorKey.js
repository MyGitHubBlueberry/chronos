import { NetworkError } from '../../shared/api/index.js'
import {
  CALENDAR_SETTINGS_ERROR_KEYS,
  CALENDAR_SETTINGS_ERROR_KEYS_BY_CODE,
  CALENDAR_SETTINGS_ERROR_KEYS_BY_MESSAGE,
  CALENDAR_SETTINGS_ERROR_KEYS_BY_STATUS,
} from './calendarSettings.constants.js'

export const toCalendarSettingsErrorKey = (error) => {
  if (error instanceof NetworkError) return CALENDAR_SETTINGS_ERROR_KEYS.network

  return (
    CALENDAR_SETTINGS_ERROR_KEYS_BY_CODE[error?.code] ??
    CALENDAR_SETTINGS_ERROR_KEYS_BY_MESSAGE[error?.message] ??
    CALENDAR_SETTINGS_ERROR_KEYS_BY_STATUS[error?.status] ??
    CALENDAR_SETTINGS_ERROR_KEYS.unknown
  )
}
