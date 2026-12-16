import { WEEKDAYS_IN_DISPLAY_ORDER } from './repeat.constants.js'

export const sortWeekdays = (weekdays) => {
  const unique = new Set(weekdays)

  return WEEKDAYS_IN_DISPLAY_ORDER.filter((weekday) => unique.has(weekday))
}
