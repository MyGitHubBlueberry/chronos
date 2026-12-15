import { DATE_UNITS } from './dates.constants.js'
import { rangeForMonth } from './rangeForMonth.js'
import { rangeForWeek } from './rangeForWeek.js'
import { rangeForYear } from './rangeForYear.js'

const rangeBuilders = Object.freeze({
  [DATE_UNITS.day]: rangeForWeek,
  [DATE_UNITS.week]: rangeForWeek,
  [DATE_UNITS.month]: rangeForMonth,
  [DATE_UNITS.year]: rangeForYear,
})

export const rangeForUnit = (date, unit) => rangeBuilders[unit](date)
