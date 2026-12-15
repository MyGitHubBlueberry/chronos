import { INVITE_PREVIEW_COPY_KEYS as KEYS } from './invites.constants.js'

const toTitleKey = (preview) => {
  if (preview.isEventInvite) return preview.eventTitle ? KEYS.eventTitle : KEYS.eventFallbackTitle

  return preview.calendarTitle ? KEYS.calendarTitle : KEYS.calendarFallbackTitle
}

const toBodyKey = (preview) => {
  if (preview.isEventInvite) return preview.inviterName ? KEYS.eventBodyFrom : KEYS.eventBody

  return preview.inviterName ? KEYS.calendarBodyFrom : KEYS.calendarBody
}

export const toInvitePreviewCopyKeys = (preview) => ({
  title: toTitleKey(preview),
  body: toBodyKey(preview),
  join: preview.isEventInvite ? KEYS.attend : KEYS.join,
  joining: preview.isEventInvite ? KEYS.attending : KEYS.joining,
  guestLogin: preview.isEventInvite ? KEYS.guestLoginAttend : KEYS.guestLoginJoin,
})
