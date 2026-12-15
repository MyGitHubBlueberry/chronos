import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { DATE_FORMATS } from '../calendarView.constants.js'

export const dateFormatters = Object.freeze(
  Object.fromEntries(Object.entries(DATE_FORMATS).map(([name, options]) => [name, new Intl.DateTimeFormat(I18N_LOCALE, options)])),
)
