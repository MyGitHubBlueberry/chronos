import { addDays } from '../dates/addDays.js'
import { combineDayAndTime } from '../dates/combineDayAndTime.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { EVENT_TYPES } from '../events.constants.js'

const readEnd = (values) => {
  if (values.type !== EVENT_TYPES.arrangement) return null
  if (!values.isAllDay) return combineDayAndTime(values.endDate, values.endTime)

  const endDay = parseDayKey(values.endDate)

  return endDay ? addDays(endDay, 1) : null
}

export const readFormDates = (values) => ({
  start: values.isAllDay ? parseDayKey(values.startDate) : combineDayAndTime(values.startDate, values.startTime),
  end: readEnd(values),
})
