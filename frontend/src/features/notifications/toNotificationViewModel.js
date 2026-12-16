import {
  INVITE_RESPONSE_DECISIONS,
  FALLBACK_NOTIFICATION_GROUP,
  NOTIFICATION_GROUP_BY_TYPE,
  NOTIFICATION_REF_TYPES,
  NOTIFICATION_TYPES,
} from './notifications.constants.js'

export const toNotificationViewModel = (notification) => {
  const isRead = notification.read_at != null
  const response = Object.hasOwn(INVITE_RESPONSE_DECISIONS, notification.payload?.response) ? notification.payload.response : null
  const populatedActor = typeof notification.actor === 'object' && notification.actor !== null ? notification.actor : null

  return {
    id: notification._id,
    type: notification.type,
    group: NOTIFICATION_GROUP_BY_TYPE[notification.type] ?? FALLBACK_NOTIFICATION_GROUP,
    isRead,
    createdAt: notification.created_at,
    calendarId: notification.calendar,
    refType: notification.ref_type,
    refId: notification.ref,
    actorId: populatedActor?._id ?? notification.actor ?? null,
    actorName: populatedActor?.display_name ?? null,
    payload: notification.payload ?? {},
    response,
    canRespond:
      notification.type === NOTIFICATION_TYPES.inviteReceived &&
      notification.ref_type === NOTIFICATION_REF_TYPES.invite &&
      !isRead &&
      response === null,
  }
}
