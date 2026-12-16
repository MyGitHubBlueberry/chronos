import { dateFormatters } from '../format/dateFormatters.js'
import { REFERENCE_SUNDAY } from '../forms/repeat.constants.js'
import { WEEKDAY_FORMATS } from './recurrence.constants.js'

export const formatWeekday = (weekday, format = WEEKDAY_FORMATS.long) => {
  const { year, monthIndex, day } = REFERENCE_SUNDAY
  const isUtc = format === WEEKDAY_FORMATS.seriesLong
  const date = isUtc ? new Date(Date.UTC(year, monthIndex, day + weekday)) : new Date(year, monthIndex, day + weekday)

  return dateFormatters[format].format(date)
}
