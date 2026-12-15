import { TIME_KEY_PATTERN } from './dates.constants.js'
import { parseDayKey } from './parseDayKey.js'

export const combineDayAndTime = (dayKey, timeKey) => {
  const day = parseDayKey(dayKey)
  const time = TIME_KEY_PATTERN.exec(timeKey ?? '')

  if (!day || !time) return null

  const [hours, minutes] = [Number(time[1]), Number(time[2])]
  const date = new Date(day.getFullYear(), day.getMonth(), day.getDate(), hours, minutes)
  const isWallClockKept = date.getHours() === hours && date.getMinutes() === minutes

  return isWallClockKept ? date : null
}
