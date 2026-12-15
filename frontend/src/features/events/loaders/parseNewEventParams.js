import { TIME_KEY_PATTERN } from '../dates/dates.constants.js'
import { NEW_EVENT_PARAMS } from '../newEvent.constants.js'
import { parseCalendarViewParams } from './parseCalendarViewParams.js'

export const parseNewEventParams = (searchParams, today = new Date()) => {
  const time = searchParams.get(NEW_EVENT_PARAMS.time)

  return {
    ...parseCalendarViewParams(searchParams, today),
    time: TIME_KEY_PATTERN.test(time ?? '') ? time : null,
  }
}
