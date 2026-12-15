import { DAYS_IN_WEEK, ISO_WEEK_THURSDAY, MS_PER_DAY } from './dates.constants.js'

export const getIsoWeekNumber = (date) => {
  const isoWeekday = date.getDay() || DAYS_IN_WEEK
  const thursday = Date.UTC(date.getFullYear(), date.getMonth(), date.getDate() + ISO_WEEK_THURSDAY - isoWeekday)
  const yearStart = Date.UTC(new Date(thursday).getUTCFullYear(), 0, 1)

  return Math.floor((thursday - yearStart) / MS_PER_DAY / DAYS_IN_WEEK) + 1
}
