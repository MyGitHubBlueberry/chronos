import { DATE_UNITS } from '../dates/dates.constants.js'
import { dateFormatters } from './dateFormatters.js'
import { formatMonthLabel } from './formatMonthLabel.js'

const periodFormatters = Object.freeze({
  [DATE_UNITS.day]: (date, days) => formatMonthLabel(days),
  [DATE_UNITS.week]: (date, days) => formatMonthLabel(days),
  [DATE_UNITS.month]: (date) => dateFormatters.month.format(date),
  [DATE_UNITS.year]: (date) => dateFormatters.year.format(date),
})

export const formatPeriodLabel = (unit, date, days) => periodFormatters[unit](date, days)
