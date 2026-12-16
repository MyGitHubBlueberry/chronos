import { REFERENCE_MONTH_DAY, REFERENCE_SUNDAY } from '../forms/repeat.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'

export const formatMonth = (month) => dateFormatters.monthName.format(new Date(REFERENCE_SUNDAY.year, month - 1, REFERENCE_MONTH_DAY))
