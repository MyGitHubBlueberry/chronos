import { REFERENCE_LEAP_YEAR } from '../forms/repeat.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'

export const formatMonthDay = (month, day) => dateFormatters.monthDayUtc.format(new Date(Date.UTC(REFERENCE_LEAP_YEAR, month - 1, day)))
