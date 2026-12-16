import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { getHourCycle } from '../../../shared/timeFormat/index.js'
import { DATE_FORMAT_OVERRIDES_BY_HOUR_CYCLE, DATE_FORMATS } from '../calendarView.constants.js'

const cache = new Map()

const hasHour = (options) => 'hour' in options || 'timeStyle' in options

const toFormatOptions = (name, options, hourCycle) => {
  const resolved = { ...options, ...DATE_FORMAT_OVERRIDES_BY_HOUR_CYCLE[hourCycle]?.[name] }

  return hasHour(resolved) ? { ...resolved, hourCycle } : resolved
}

const createFormatters = (hourCycle) =>
  Object.freeze(
    Object.fromEntries(
      Object.entries(DATE_FORMATS).map(([name, options]) => [
        name,
        new Intl.DateTimeFormat(I18N_LOCALE, toFormatOptions(name, options, hourCycle)),
      ]),
    ),
  )

const getFormatters = (hourCycle) => {
  if (!cache.has(hourCycle)) cache.set(hourCycle, createFormatters(hourCycle))

  return cache.get(hourCycle)
}

export const dateFormatters = Object.freeze(
  Object.defineProperties(
    {},
    Object.fromEntries(
      Object.keys(DATE_FORMATS).map((name) => [name, { enumerable: true, get: () => getFormatters(getHourCycle())[name] }]),
    ),
  ),
)
