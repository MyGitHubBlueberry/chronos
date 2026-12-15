import { NOTIFICATION_REF_TYPES } from './notifications.constants.js'

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

const canDescribeWithPayload = ({ refType, payload }) =>
  hasText(payload.calendar_title) && (refType !== NOTIFICATION_REF_TYPES.event || hasText(payload.title))

export const toNotificationText = (t, notification) => {
  const typeKey = `types.${notification.type}`
  const fallbackDescription = t('fallback.description')
  const values = { calendar: notification.payload.calendar_title, title: notification.payload.title }

  return {
    title: t(`${typeKey}.title`, { defaultValue: t('fallback.title') }),
    description: canDescribeWithPayload(notification)
      ? t(`${typeKey}.description`, { values, defaultValue: fallbackDescription })
      : t(`${typeKey}.descriptionGeneric`, { defaultValue: fallbackDescription }),
  }
}
