import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { EVENT_SEARCH_DATE_FORMATS } from './eventSearch.constants.js'

export const searchDateFormatters = Object.freeze(
  Object.fromEntries(
    Object.entries(EVENT_SEARCH_DATE_FORMATS).map(([name, options]) => [name, new Intl.DateTimeFormat(I18N_LOCALE, options)]),
  ),
)
