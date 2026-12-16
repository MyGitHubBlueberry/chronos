import { DAYS_IN_WEEK } from '../dates/dates.constants.js'
import { REPEAT_LAST_ORDINAL, REPEAT_ORDINAL_WINDOW_DAYS, REPEAT_REGULAR_ORDINALS } from './repeat.constants.js'

export const toOrdinalOptions = (day, daysInMonth) => {
  const regular = REPEAT_REGULAR_ORDINALS[Math.ceil(day / DAYS_IN_WEEK) - 1]
  const isLast = day > daysInMonth - REPEAT_ORDINAL_WINDOW_DAYS

  return [...(regular ? [regular] : []), ...(isLast ? [REPEAT_LAST_ORDINAL] : [])]
}
