import { NetworkError } from '../../shared/api/index.js'
import { CATEGORY_TITLE_IN_USE_MESSAGE, EVENT_ERROR_KEYS, EVENT_ERROR_KEYS_BY_STATUS, READ_ONLY_CALENDAR_MESSAGE } from './events.constants.js'

export const toEventErrorKey = (error) => {
  if (error instanceof NetworkError) return EVENT_ERROR_KEYS.network
  if (error?.message === READ_ONLY_CALENDAR_MESSAGE) return EVENT_ERROR_KEYS.readOnlyCalendar
  if (error?.message === CATEGORY_TITLE_IN_USE_MESSAGE) return EVENT_ERROR_KEYS.categoryTitleInUse

  return EVENT_ERROR_KEYS_BY_STATUS[error?.status] ?? EVENT_ERROR_KEYS.unknown
}
