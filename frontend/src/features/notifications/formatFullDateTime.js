import { memoizeByLocale } from './memoizeByLocale.js'
import { DATE_TIME_FULL_FORMAT_OPTIONS } from './notifications.constants.js'

const getFullFormat = memoizeByLocale((locale) =>
  memoizeByLocale((hourCycle) => new Intl.DateTimeFormat(locale, { ...DATE_TIME_FULL_FORMAT_OPTIONS, hourCycle })),
)

export const formatFullDateTime = (iso, locale, hourCycle) => {
  const date = new Date(iso)

  return Number.isNaN(date.getTime()) ? '' : getFullFormat(locale)(hourCycle).format(date)
}
