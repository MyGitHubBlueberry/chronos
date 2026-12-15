import { EMAIL_RECIPIENT_MARKER, INVITE_TYPES } from '../calendarSettings.constants.js'

const toRecipientField = (recipient) =>
  recipient.includes(EMAIL_RECIPIENT_MARKER) ? { invited_email: recipient } : { invited_login: recipient }

export const toInvitePayload = ({ type, recipient = '', expiresAt, eventId }) =>
  type === INVITE_TYPES.joinLink
    ? { type: INVITE_TYPES.joinLink, expires_at: new Date(expiresAt).toISOString() }
    : { type: INVITE_TYPES.direct, ...toRecipientField(recipient.trim()), event: eventId || undefined }
