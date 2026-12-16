import { INVITE_PREVIEW_COPY_KEYS as KEYS, INVITE_TYPES } from './invites.constants.js'

const toTitleKey = (preview) => {
  if (preview.isEventInvite) return preview.eventTitle ? KEYS.eventTitle : KEYS.eventFallbackTitle

  return preview.calendarTitle ? KEYS.calendarTitle : KEYS.calendarFallbackTitle
}

const toBodyKey = (preview) => {
  if (preview.isEventInvite && preview.occurrenceStart) {
    return preview.inviterName ? KEYS.eventDateBodyFrom : KEYS.eventDateBody
  }
  if (preview.isEventInvite) return preview.inviterName ? KEYS.eventBodyFrom : KEYS.eventBody
  if (preview.type === INVITE_TYPES.joinLink) return KEYS.joinLinkBody

  return preview.inviterName ? KEYS.calendarBodyFrom : KEYS.calendarBody
}

export const toInvitePreviewCopyKeys = (preview) => ({
  title: toTitleKey(preview),
  body: toBodyKey(preview),
  expiry: preview.type === INVITE_TYPES.joinLink ? KEYS.validUntil : KEYS.expires,
  join: preview.isEventInvite ? KEYS.attend : KEYS.join,
  joining: preview.isEventInvite ? KEYS.attending : KEYS.joining,
  guestLogin: preview.isEventInvite ? KEYS.guestLoginAttend : KEYS.guestLoginJoin,
})
