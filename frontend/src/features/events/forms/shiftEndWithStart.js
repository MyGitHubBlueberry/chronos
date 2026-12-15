import { dayKeyDistance } from '../dates/dayKeyDistance.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { timeKeyToMinutes } from '../dates/timeKeyToMinutes.js'
import { toDayKey } from '../dates/toDayKey.js'
import { toTimeKey } from '../dates/toTimeKey.js'
import { isValidStart } from './isValidStart.js'

export const shiftEndWithStart = (lastStart, next) => {
  if (!lastStart || lastStart.isAllDay !== next.isAllDay || !isValidStart(next)) return next

  const dayShift = dayKeyDistance(lastStart.startDate, next.startDate)
  const endDay = parseDayKey(next.endDate)

  if (dayShift === null || !endDay) return next

  const endMinutes = timeKeyToMinutes(next.endTime)
  const minuteShift = next.isAllDay || endMinutes === null ? 0 : timeKeyToMinutes(next.startTime) - timeKeyToMinutes(lastStart.startTime)
  const end = new Date(endDay.getFullYear(), endDay.getMonth(), endDay.getDate() + dayShift, 0, (endMinutes ?? 0) + minuteShift)

  return {
    ...next,
    endDate: toDayKey(end),
    endTime: next.isAllDay || endMinutes === null ? next.endTime : toTimeKey(end),
  }
}
