import { DAY_KEY_PATTERN, MAX_DAY_KEY_YEAR, MIN_DAY_KEY_YEAR } from './dates.constants.js'

const isAcceptedYear = (year) => year >= MIN_DAY_KEY_YEAR && year <= MAX_DAY_KEY_YEAR

export const parseDayKey = (value) => {
  const match = DAY_KEY_PATTERN.exec(value ?? '')
  if (!match) return null

  const [year, month, day] = match.slice(1).map(Number)
  if (!isAcceptedYear(year)) return null

  const date = new Date(year, month - 1, day)
  const isReal = date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day

  return isReal ? date : null
}
