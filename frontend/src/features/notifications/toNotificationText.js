import { isolate } from '../../shared/i18n/isolate.js'
import { hasEventInviteTitle, isEventInviteNotification } from './isEventInviteNotification.js'
import { ACTOR_NAME_NOTIFICATION_TYPES, NOTIFICATION_REF_TYPES, NOTIFICATION_TYPES } from './notifications.constants.js'

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

const canDescribeWithPayload = ({ type, refType, payload, actorName }) =>
  (!ACTOR_NAME_NOTIFICATION_TYPES.has(type) || hasText(actorName)) &&
  hasText(payload.calendar_title) && (refType !== NOTIFICATION_REF_TYPES.event || hasText(payload.title))

const toDescriptionKey = (notification) => {
  if (!isEventInviteNotification(notification)) return 'description'

  const isAnonymous = notification.type === NOTIFICATION_TYPES.inviteReceived && !hasText(notification.actorName)

  return `descriptionEvent${hasEventInviteTitle(notification) ? '' : 'Untitled'}${isAnonymous ? 'Anonymous' : ''}`
}

export const toNotificationText = (t, notification) => {
  const typeKey = `types.${notification.type}`
  const fallbackDescription = t('fallback.description')
  const values = {
    calendar: isolate(notification.payload.calendar_title),
    title: isolate(notification.payload.title),
    eventTitle: isolate(notification.payload.event_title),
    actor: isolate(notification.actorName),
  }
  const defaultTitle = t(`${typeKey}.title`, { defaultValue: t('fallback.title') })

  return {
    title: isEventInviteNotification(notification) ? t(`${typeKey}.titleEvent`, { defaultValue: defaultTitle }) : defaultTitle,
    description: canDescribeWithPayload(notification)
      ? t(`${typeKey}.${toDescriptionKey(notification)}`, { values, defaultValue: fallbackDescription })
      : t(`${typeKey}.descriptionGeneric`, { defaultValue: fallbackDescription }),
  }
}
