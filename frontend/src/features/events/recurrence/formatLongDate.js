import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { LONG_DATE_FORMAT } from './recurrence.constants.js'

const formatter = new Intl.DateTimeFormat(I18N_LOCALE, LONG_DATE_FORMAT)

export const formatLongDate = (date) => formatter.format(date)
