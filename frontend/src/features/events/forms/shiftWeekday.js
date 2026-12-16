import { DAYS_IN_WEEK } from '../dates/dates.constants.js'

export const shiftWeekday = (weekday, shift) => (((weekday + shift) % DAYS_IN_WEEK) + DAYS_IN_WEEK) % DAYS_IN_WEEK
