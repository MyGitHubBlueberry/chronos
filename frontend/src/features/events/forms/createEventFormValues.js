import { addMinutes } from '../dates/addMinutes.js'
import { combineDayAndTime } from '../dates/combineDayAndTime.js'
import { defaultEventStart } from '../dates/defaultEventStart.js'
import { isSameDay } from '../dates/isSameDay.js'
import { toDayKey } from '../dates/toDayKey.js'
import { toTimeKey } from '../dates/toTimeKey.js'
import { EVENT_TYPES } from '../events.constants.js'
import { EVENT_DEFAULT_DURATION_MINUTES, LAST_TIME_KEY_OF_DAY, REPEAT_NONE } from './eventForm.constants.js'
import { REPEAT_DEFAULT_VALUES } from './repeat.constants.js'

export const createEventFormValues = ({ day, now, categoryId = null, time = null, type = null }) => {
  const start = combineDayAndTime(toDayKey(day), time) ?? defaultEventStart(day, now)
  const end = addMinutes(start, EVENT_DEFAULT_DURATION_MINUTES)
  const startTime = toTimeKey(start)
  const isClampedToDayEnd = !isSameDay(start, end) && startTime < LAST_TIME_KEY_OF_DAY

  return {
    type: type ?? EVENT_TYPES.arrangement,
    title: '',
    scope: null,
    isAllDay: false,
    startDate: toDayKey(start),
    startTime,
    endDate: toDayKey(isClampedToDayEnd ? start : end),
    endTime: isClampedToDayEnd ? LAST_TIME_KEY_OF_DAY : toTimeKey(end),
    repeat: REPEAT_NONE,
    ...REPEAT_DEFAULT_VALUES,
    categoryId,
    color: null,
    description: '',
  }
}
