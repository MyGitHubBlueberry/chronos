import { formatWeekday } from '../recurrence/formatWeekday.js'
import { WEEKDAY_FORMATS } from '../recurrence/recurrence.constants.js'
import { WEEKDAYS_IN_DISPLAY_ORDER } from './repeat.constants.js'

export const toRepeatWeekdayOptions = (selected, lockedWeekday) =>
  WEEKDAYS_IN_DISPLAY_ORDER.map((weekday) => ({
    value: weekday,
    label: formatWeekday(weekday, WEEKDAY_FORMATS.short),
    longLabel: formatWeekday(weekday, WEEKDAY_FORMATS.long),
    isSelected: selected.includes(weekday),
    isLocked: weekday === lockedWeekday,
  }))
