import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { SETTINGS_DATE_FORMAT } from '../calendarSettingsView.constants.js'

const formatter = new Intl.DateTimeFormat(I18N_LOCALE, SETTINGS_DATE_FORMAT)

export const formatSettingsDate = (value) => {
  const date = value ? new Date(value) : null

  return date && !Number.isNaN(date.getTime()) ? formatter.format(date) : null
}
