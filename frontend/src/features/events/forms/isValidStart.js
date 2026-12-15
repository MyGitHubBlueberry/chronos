import { parseDayKey } from '../dates/parseDayKey.js'
import { timeKeyToMinutes } from '../dates/timeKeyToMinutes.js'

export const isValidStart = (values) =>
  Boolean(parseDayKey(values.startDate)) && (values.isAllDay || timeKeyToMinutes(values.startTime) !== null)
