import { MINUTES_PER_HOUR, TIME_KEY_PATTERN } from './dates.constants.js'

export const timeKeyToMinutes = (timeKey) => {
  const time = TIME_KEY_PATTERN.exec(timeKey ?? '')

  return time ? Number(time[1]) * MINUTES_PER_HOUR + Number(time[2]) : null
}
