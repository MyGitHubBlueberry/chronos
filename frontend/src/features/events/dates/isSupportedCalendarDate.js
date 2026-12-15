import { MAX_DAY_KEY_YEAR, MIN_DAY_KEY_YEAR } from './dates.constants.js'

export const isSupportedCalendarDate = (date) =>
  date.getFullYear() >= MIN_DAY_KEY_YEAR && date.getFullYear() <= MAX_DAY_KEY_YEAR
