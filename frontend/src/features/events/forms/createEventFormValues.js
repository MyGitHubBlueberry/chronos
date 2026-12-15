import { addMinutes } from '../dates/addMinutes.js'
import { defaultEventStart } from '../dates/defaultEventStart.js'
import { isSameDay } from '../dates/isSameDay.js'
import { toDayKey } from '../dates/toDayKey.js'
import { toTimeKey } from '../dates/toTimeKey.js'
import { EVENT_TYPES } from '../events.constants.js'
import { EVENT_DEFAULT_DURATION_MINUTES, LAST_TIME_KEY_OF_DAY, REPEAT_NONE } from './eventForm.constants.js'

export const createEventFormValues = ({ day, now, categoryId = null }) => {
  const start = defaultEventStart(day, now)
  const end = addMinutes(start, EVENT_DEFAULT_DURATION_MINUTES)
  const endsSameDay = isSameDay(start, end)

  return {
    type: EVENT_TYPES.arrangement,
    title: '',
    scope: null,
    isAllDay: false,
    startDate: toDayKey(start),
    startTime: toTimeKey(start),
    endDate: toDayKey(endsSameDay ? end : start),
    endTime: endsSameDay ? toTimeKey(end) : LAST_TIME_KEY_OF_DAY,
    repeat: REPEAT_NONE,
    categoryId,
    description: '',
  }
}
