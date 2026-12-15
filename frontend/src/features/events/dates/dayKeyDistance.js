import { MS_PER_DAY } from './dates.constants.js'
import { parseDayKey } from './parseDayKey.js'

export const dayKeyDistance = (fromKey, toKey) => {
  const from = parseDayKey(fromKey)
  const to = parseDayKey(toKey)

  return from && to ? Math.round((to - from) / MS_PER_DAY) : null
}
