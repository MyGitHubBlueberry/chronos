import { NetworkError } from '../../shared/api/index.js'
import { CALENDAR_ERROR_KEYS, CALENDAR_ERROR_KEYS_BY_STATUS, MAIN_CALENDAR_HIDE_MESSAGE } from './calendar.constants.js'

export const toCalendarErrorKey = (error) => {
  if (error instanceof NetworkError) return CALENDAR_ERROR_KEYS.network
  if (error?.message === MAIN_CALENDAR_HIDE_MESSAGE) return CALENDAR_ERROR_KEYS.mainCalendarCannotBeHidden

  return CALENDAR_ERROR_KEYS_BY_STATUS[error?.status] ?? CALENDAR_ERROR_KEYS.unknown
}
