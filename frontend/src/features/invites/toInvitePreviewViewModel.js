import { isDateUnavailable } from './isDateUnavailable.js'
import { INVITE_TYPES } from './invites.constants.js'

const toId = (value) => (value && typeof value === 'object' ? value._id : value) ?? null

export const toInvitePreviewViewModel = (invite) => ({
  type: invite?.type === INVITE_TYPES.joinLink ? INVITE_TYPES.joinLink : INVITE_TYPES.direct,
  calendarId: toId(invite?.calendar),
  calendarTitle: invite?.calendar?.title || null,
  isEventInvite: Boolean(invite?.event),
  eventTitle: invite?.event?.title || null,
  occurrenceStart: invite?.occurrence_start_at ?? null,
  isAllDay: invite?.event?.is_all_day === true,
  isDateUnavailable: isDateUnavailable(invite),
  inviterName: invite?.created_by?.display_name || null,
  expiresAt: invite?.expires_at ?? null,
  status: invite?.status ?? null,
})
