import { parseDayKey } from '../../events/dates/parseDayKey.js'

export const endOfLocalDay = (dayKey) => {
  const day = parseDayKey(dayKey)

  return day ? new Date(new Date(day.getFullYear(), day.getMonth(), day.getDate() + 1).getTime() - 1) : null
}
