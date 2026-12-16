import { isolate } from '../../shared/i18n/isolate.js'
import { formatOccurrenceDate } from '../events/recurrence/formatOccurrenceDate.js'
import { hasEventInviteTitle, isEventInviteNotification } from './isEventInviteNotification.js'
import {
  ACTOR_NAME_NOTIFICATION_TYPES,
  DATED_DESCRIPTION_NOTIFICATION_TYPES,
  NOTIFICATION_REF_TYPES,
  NOTIFICATION_TYPES,
} from './notifications.constants.js'

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

const canDescribeWithPayload = ({ type, refType, payload, actorName }) =>
  (!ACTOR_NAME_NOTIFICATION_TYPES.has(type) || hasText(actorName)) &&
  hasText(payload.calendar_title) && (refType !== NOTIFICATION_REF_TYPES.event || hasText(payload.title))

const toDescriptionKey = (notification) => {
  if (!isEventInviteNotification(notification)) {
    const isDated = DATED_DESCRIPTION_NOTIFICATION_TYPES.has(notification.type) && Boolean(notification.payload.occurrence_start_at)

    return isDated ? 'descriptionDate' : 'description'
  }

  const isAnonymous = notification.type === NOTIFICATION_TYPES.inviteReceived && !hasText(notification.actorName)

  const isDated = Boolean(notification.payload.occurrence_start_at)

  return `descriptionEvent${isDated ? 'Date' : ''}${hasEventInviteTitle(notification) ? '' : 'Untitled'}${isAnonymous ? 'Anonymous' : ''}`
}

export const toNotificationText = (t, notification) => {
  const typeKey = `types.${notification.type}`
  const fallbackDescription = t('fallback.description')
  const values = {
    calendar: isolate(notification.payload.calendar_title),
    title: isolate(notification.payload.title),
    eventTitle: isolate(notification.payload.event_title),
    actor: isolate(notification.actorName),
    date: formatOccurrenceDate(notification.payload.occurrence_start_at, notification.payload.is_all_day === true),
  }
  const defaultTitle = t(`${typeKey}.title`, { defaultValue: t('fallback.title') })

  return {
    title: isEventInviteNotification(notification) ? t(`${typeKey}.titleEvent`, { defaultValue: defaultTitle }) : defaultTitle,
    description: canDescribeWithPayload(notification)
      ? t(`${typeKey}.${toDescriptionKey(notification)}`, { values, defaultValue: fallbackDescription })
      : t(`${typeKey}.descriptionGeneric`, { defaultValue: fallbackDescription }),
  }
}
