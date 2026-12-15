import { INVITE_TYPES } from './invites.constants.js'

const toId = (value) => (value && typeof value === 'object' ? value._id : value) ?? null

export const toInvitePreviewViewModel = (invite) => ({
  type: invite?.type === INVITE_TYPES.joinLink ? INVITE_TYPES.joinLink : INVITE_TYPES.direct,
  calendarId: toId(invite?.calendar),
  calendarTitle: invite?.calendar?.title || null,
  isEventInvite: invite?.event !== undefined,
  isEventMissing: invite?.event === null,
  eventTitle: invite?.event?.title || null,
  inviterName: invite?.created_by?.display_name || null,
  expiresAt: invite?.expires_at ?? null,
})
