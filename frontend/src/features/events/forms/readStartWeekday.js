import { parseDayKey } from '../dates/parseDayKey.js'

export const readStartWeekday = (values) => parseDayKey(values.startDate)?.getDay() ?? null
