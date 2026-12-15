import { isolate } from '../../shared/i18n/isolate.js'
import { NOTIFICATION_REF_TYPES, NOTIFICATION_TYPES } from './notifications.constants.js'

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

const ACTOR_NAME_TYPES = new Set([
  NOTIFICATION_TYPES.inviteAccepted,
  NOTIFICATION_TYPES.inviteDeclined,
  NOTIFICATION_TYPES.memberJoined,
])

const canDescribeWithPayload = ({ type, refType, payload, actorName }) =>
  (!ACTOR_NAME_TYPES.has(type) || hasText(actorName)) &&
  hasText(payload.calendar_title) && (refType !== NOTIFICATION_REF_TYPES.event || hasText(payload.title))

export const toNotificationText = (t, notification) => {
  const typeKey = `types.${notification.type}`
  const fallbackDescription = t('fallback.description')
  const values = {
    calendar: isolate(notification.payload.calendar_title),
    title: isolate(notification.payload.title),
    actor: isolate(notification.actorName),
  }

  return {
    title: t(`${typeKey}.title`, { defaultValue: t('fallback.title') }),
    description: canDescribeWithPayload(notification)
      ? t(`${typeKey}.description`, { values, defaultValue: fallbackDescription })
      : t(`${typeKey}.descriptionGeneric`, { defaultValue: fallbackDescription }),
  }
}
