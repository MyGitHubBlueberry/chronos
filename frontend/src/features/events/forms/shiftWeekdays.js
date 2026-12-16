import { shiftWeekday } from './shiftWeekday.js'
import { sortWeekdays } from './sortWeekdays.js'

export const shiftWeekdays = (weekdays, shift) => sortWeekdays(weekdays.map((weekday) => shiftWeekday(weekday, shift)))
