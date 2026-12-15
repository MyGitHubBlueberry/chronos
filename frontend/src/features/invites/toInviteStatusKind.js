import { INVITE_STATUS_KIND_VALUES, INVITE_STATUS_KINDS } from './invites.constants.js'

export const toInviteStatusKind = (kind) => (INVITE_STATUS_KIND_VALUES.includes(kind) ? kind : INVITE_STATUS_KINDS.unknown)
