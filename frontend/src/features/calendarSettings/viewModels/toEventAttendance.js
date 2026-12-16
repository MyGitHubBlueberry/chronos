import { INVITE_STATUSES } from '../calendarSettings.constants.js'

export const toEventAttendance = (invites) => {
  const accepted = invites.filter((invite) => invite.status === INVITE_STATUSES.accepted)
  const seriesUserIds = new Set(accepted.filter((invite) => !invite.occurrenceStart).map((invite) => invite.invitedUserId))

  return accepted.filter((invite) => !invite.occurrenceStart || !seriesUserIds.has(invite.invitedUserId))
}
