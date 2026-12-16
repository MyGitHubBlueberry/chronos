import { NOTIFICATION_TYPES } from './notifications.constants.js'

const INVITE_NOTIFICATION_TYPES = new Set([
  NOTIFICATION_TYPES.inviteReceived,
  NOTIFICATION_TYPES.inviteAccepted,
  NOTIFICATION_TYPES.inviteDeclined,
  NOTIFICATION_TYPES.inviteRevoked,
])

const hasText = (value) => typeof value === 'string' && value.trim() !== ''

export const hasEventInviteTitle = ({ payload }) => hasText(payload?.event_title)

export const isEventInviteNotification = (notification) =>
  INVITE_NOTIFICATION_TYPES.has(notification.type) &&
  (hasEventInviteTitle(notification) || notification.payload?.event != null)
