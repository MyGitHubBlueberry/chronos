import { memoizeByLocale } from './memoizeByLocale.js'
import {
  DATE_OTHER_YEAR_FORMAT_OPTIONS,
  DATE_SAME_YEAR_FORMAT_OPTIONS,
  RELATIVE_TIME_FORMAT_OPTIONS,
  RELATIVE_TIME_UNITS_MS,
} from './notifications.constants.js'

const getRelativeFormat = memoizeByLocale((locale) => new Intl.RelativeTimeFormat(locale, RELATIVE_TIME_FORMAT_OPTIONS))

const getSameYearFormat = memoizeByLocale((locale) => new Intl.DateTimeFormat(locale, DATE_SAME_YEAR_FORMAT_OPTIONS))

const getOtherYearFormat = memoizeByLocale((locale) => new Intl.DateTimeFormat(locale, DATE_OTHER_YEAR_FORMAT_OPTIONS))

const startOfDay = (date) => new Date(date.getFullYear(), date.getMonth(), date.getDate()).getTime()

const calendarDaysBetween = (from, to) => Math.round((startOfDay(to) - startOfDay(from)) / RELATIVE_TIME_UNITS_MS.day)

const capitalize = (text, locale) => text.charAt(0).toLocaleUpperCase(locale) + text.slice(1)

export const formatRelativeTime = (iso, now, locale) => {
  const date = new Date(iso)

  if (Number.isNaN(date.getTime())) return ''

  const elapsed = Math.max(now - date.getTime(), 0)
  const relative = getRelativeFormat(locale)

  if (elapsed < RELATIVE_TIME_UNITS_MS.minute) return capitalize(relative.format(0, 'second'), locale)
  if (elapsed < RELATIVE_TIME_UNITS_MS.hour) return relative.format(-Math.floor(elapsed / RELATIVE_TIME_UNITS_MS.minute), 'minute')
  if (elapsed < RELATIVE_TIME_UNITS_MS.day) return relative.format(-Math.floor(elapsed / RELATIVE_TIME_UNITS_MS.hour), 'hour')

  const today = new Date(now)

  if (calendarDaysBetween(date, today) === 1) return capitalize(relative.format(-1, 'day'), locale)

  const format = date.getFullYear() === today.getFullYear() ? getSameYearFormat(locale) : getOtherYearFormat(locale)

  return format.format(date)
}
