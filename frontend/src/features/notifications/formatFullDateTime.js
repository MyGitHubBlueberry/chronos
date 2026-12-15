import { memoizeByLocale } from './memoizeByLocale.js'
import { DATE_TIME_FULL_FORMAT_OPTIONS } from './notifications.constants.js'

const getFullFormat = memoizeByLocale((locale) => new Intl.DateTimeFormat(locale, DATE_TIME_FULL_FORMAT_OPTIONS))

export const formatFullDateTime = (iso, locale) => {
  const date = new Date(iso)

  return Number.isNaN(date.getTime()) ? '' : getFullFormat(locale).format(date)
}
