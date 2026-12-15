import { DAYS_IN_WEEK, WEEK_STARTS_ON } from './dates.constants.js'

export const startOfWeek = (date, weekStartsOn = WEEK_STARTS_ON) => {
  const daysSinceWeekStart = (date.getDay() - weekStartsOn + DAYS_IN_WEEK) % DAYS_IN_WEEK

  return new Date(date.getFullYear(), date.getMonth(), date.getDate() - daysSinceWeekStart)
}
