import { MONTHS_IN_YEAR } from './dates/dates.constants.js'

export const YEAR_DAY_DENSITY_THRESHOLDS = Object.freeze([1, 2, 4])

export const YEAR_MONTH_INDEXES = Object.freeze(Array.from({ length: MONTHS_IN_YEAR }, (_, index) => index))
