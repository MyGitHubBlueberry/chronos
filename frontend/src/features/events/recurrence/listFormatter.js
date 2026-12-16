import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'

const formatter = new Intl.ListFormat(I18N_LOCALE, { style: 'long', type: 'conjunction' })

export const formatList = (items) => formatter.format(items)
