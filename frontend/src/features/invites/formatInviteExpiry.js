import { I18N_LOCALE } from '../../shared/i18n/i18n.constants.js'
import { INVITE_EXPIRY_FORMAT } from './invites.constants.js'

const formatters = new Map()

const getFormatter = (hourCycle) => {
  if (!formatters.has(hourCycle)) {
    formatters.set(hourCycle, new Intl.DateTimeFormat(I18N_LOCALE, { ...INVITE_EXPIRY_FORMAT, hourCycle }))
  }

  return formatters.get(hourCycle)
}

export const formatInviteExpiry = (value, hourCycle) => {
  const date = value ? new Date(value) : null

  return date && !Number.isNaN(date.getTime()) ? { label: getFormatter(hourCycle).format(date), iso: date.toISOString() } : null
}
