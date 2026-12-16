import { INVITE_PREVIEW_STATUSES } from './invites.constants.js'

export const isDateUnavailable = (invite, now = Date.now()) =>
  Boolean(invite?.occurrence_start_at) &&
  invite.status === INVITE_PREVIEW_STATUSES.expired &&
  Date.parse(invite.expires_at) > now
