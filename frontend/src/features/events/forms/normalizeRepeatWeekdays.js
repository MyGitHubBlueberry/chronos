import { WEEKDAYS_IN_DISPLAY_ORDER } from './repeat.constants.js'
import { sortWeekdays } from './sortWeekdays.js'

export const normalizeRepeatWeekdays = (weekdays, lockedWeekday) =>
  sortWeekdays(weekdays.filter((weekday) => WEEKDAYS_IN_DISPLAY_ORDER.includes(weekday) && weekday !== lockedWeekday))
