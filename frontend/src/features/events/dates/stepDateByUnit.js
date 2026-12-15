import { addDays } from './addDays.js'
import { addMonths } from './addMonths.js'
import { DATE_UNITS, DAYS_IN_WEEK, MONTHS_IN_YEAR } from './dates.constants.js'

const steppers = Object.freeze({
  [DATE_UNITS.day]: (date, amount) => addDays(date, amount),
  [DATE_UNITS.week]: (date, amount) => addDays(date, amount * DAYS_IN_WEEK),
  [DATE_UNITS.month]: (date, amount) => addMonths(date, amount),
  [DATE_UNITS.year]: (date, amount) => addMonths(date, amount * MONTHS_IN_YEAR),
})

export const stepDateByUnit = (date, unit, amount) => steppers[unit](date, amount)
