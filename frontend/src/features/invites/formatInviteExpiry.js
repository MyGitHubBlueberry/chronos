import { I18N_LOCALE } from '../../shared/i18n/i18n.constants.js'
import { INVITE_EXPIRY_FORMAT } from './invites.constants.js'

const formatter = new Intl.DateTimeFormat(I18N_LOCALE, INVITE_EXPIRY_FORMAT)

export const formatInviteExpiry = (value) => {
  const date = value ? new Date(value) : null

  return date && !Number.isNaN(date.getTime()) ? { label: formatter.format(date), iso: date.toISOString() } : null
}
