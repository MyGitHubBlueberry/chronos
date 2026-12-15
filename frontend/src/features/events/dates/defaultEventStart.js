import { LAST_HOUR_OF_DAY } from './dates.constants.js'

export const defaultEventStart = (day, now) => {
  const isRoundHour = now.getMinutes() === 0 && now.getSeconds() === 0 && now.getMilliseconds() === 0
  const hour = Math.min(now.getHours() + (isRoundHour ? 0 : 1), LAST_HOUR_OF_DAY)

  return new Date(day.getFullYear(), day.getMonth(), day.getDate(), hour)
}
