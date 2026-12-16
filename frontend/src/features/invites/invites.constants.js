import { StatusCodes } from 'http-status-codes'
import { INVITE_FORBIDDEN_MESSAGES, OCCURRENCE_UNAVAILABLE_CODE } from '../notifications/notifications.constants.js'

export const INVITE_TOKEN_PARAM = 'token'

export const INVITE_TOKEN_PATTERN = /^[a-f\d]{64}$/i

export const PENDING_INVITE_STORAGE_KEY = 'chronos.pendingInvite'

export const PENDING_INVITE_TTL_MS = 24 * 60 * 60 * 1000

export const INVITE_TYPES = Object.freeze({
  joinLink: 'JoinLink',
  direct: 'DirectInvite',
})

export const INVITE_PREVIEW_STATUSES = Object.freeze({
  pending: 'pending',
  accepting: 'accepting',
  accepted: 'accepted',
  declined: 'declined',
  expired: 'expired',
})

export const INVITE_INTENTS = Object.freeze({
  join: 'join',
  decline: 'decline',
})

export const INVITE_ERROR_COPY_SECTIONS = Object.freeze({
  [INVITE_INTENTS.join]: 'errors',
  [INVITE_INTENTS.decline]: 'declineErrors',
})

export const INVITE_STATUS_KINDS = Object.freeze({
  missing: 'missing',
  invalid: 'invalid',
  expired: 'expired',
  used: 'used',
  declined: 'declined',
  notRecipient: 'notRecipient',
  unavailable: 'unavailable',
  inviterLostAccess: 'inviterLostAccess',
  alreadyMember: 'alreadyMember',
  dateUnavailable: 'dateUnavailable',
  network: 'network',
  server: 'server',
  unknown: 'unknown',
})

export const INVITE_ERROR_KINDS = Object.freeze({
  ...INVITE_STATUS_KINDS,
  emailNotConfirmed: 'emailNotConfirmed',
  unauthorized: 'unauthorized',
})

export const INVITE_STATUS_KIND_VALUES = Object.freeze(Object.values(INVITE_STATUS_KINDS))

export const INLINE_JOIN_ERROR_KINDS = Object.freeze([
  INVITE_ERROR_KINDS.network,
  INVITE_ERROR_KINDS.server,
  INVITE_ERROR_KINDS.unknown,
  INVITE_ERROR_KINDS.emailNotConfirmed,
])

export const RETRYABLE_STATUS_KINDS = Object.freeze([
  INVITE_STATUS_KINDS.network,
  INVITE_STATUS_KINDS.server,
  INVITE_STATUS_KINDS.unknown,
])

export const INVITE_STATUS_KINDS_BY_PREVIEW_STATUS = Object.freeze({
  [INVITE_PREVIEW_STATUSES.expired]: INVITE_STATUS_KINDS.expired,
  [INVITE_PREVIEW_STATUSES.declined]: INVITE_STATUS_KINDS.declined,
  [INVITE_PREVIEW_STATUSES.accepted]: INVITE_STATUS_KINDS.used,
})

export const JOINABLE_PREVIEW_STATUSES = Object.freeze([INVITE_PREVIEW_STATUSES.pending, INVITE_PREVIEW_STATUSES.accepting])

export const PENDING_INVITE_CLEAR_KINDS = Object.freeze([
  INVITE_STATUS_KINDS.invalid,
  INVITE_STATUS_KINDS.expired,
  INVITE_STATUS_KINDS.used,
  INVITE_STATUS_KINDS.declined,
  INVITE_STATUS_KINDS.notRecipient,
  INVITE_STATUS_KINDS.unavailable,
  INVITE_STATUS_KINDS.inviterLostAccess,
  INVITE_STATUS_KINDS.alreadyMember,
  INVITE_STATUS_KINDS.dateUnavailable,
])

export const EVENT_AWARE_STATUS_KINDS = Object.freeze([
  INVITE_STATUS_KINDS.used,
  INVITE_STATUS_KINDS.declined,
  INVITE_STATUS_KINDS.unavailable,
])

export const INVITE_STATUS_COPY_FIELDS = Object.freeze({
  title: 'title',
  body: 'body',
  eventTitle: 'eventTitle',
  eventBody: 'eventBody',
})

export const INVITE_PREVIEW_COPY_KEYS = Object.freeze({
  calendarTitle: 'preview.calendarTitle',
  calendarFallbackTitle: 'preview.fallbackTitle',
  eventTitle: 'preview.eventTitle',
  eventFallbackTitle: 'preview.eventFallbackTitle',
  joinLinkBody: 'preview.joinLinkBody',
  calendarBody: 'preview.calendarBody',
  calendarBodyFrom: 'preview.calendarBodyFrom',
  eventBody: 'preview.eventBody',
  eventBodyFrom: 'preview.eventBodyFrom',
  eventDateBody: 'preview.eventDateBody',
  eventDateBodyFrom: 'preview.eventDateBodyFrom',
  expires: 'preview.expires',
  validUntil: 'preview.validUntil',
  join: 'preview.join',
  joining: 'preview.joining',
  attend: 'preview.attend',
  attending: 'preview.attending',
  guestLoginJoin: 'preview.guestLoginJoin',
  guestLoginAttend: 'preview.guestLoginAttend',
})

export const INVITE_API_MESSAGES = Object.freeze({
  missingInvite: 'Invite not found.',
  expired: 'Invite has expired.',
  statusExpired: 'Invite is expired.',
  statusAccepted: 'Invite is accepted.',
  statusAccepting: 'Invite is accepting.',
  statusDeclined: 'Invite is declined.',
  alreadyDeclined: 'Invitation is already declined.',
  notPending: 'Invitation is no longer pending.',
  noLongerAvailable: 'Invitation is no longer available.',
  calendarNoLongerAvailable: 'Calendar is no longer available.',
  notRecipient: 'This invite was not sent to you.',
})

export const INVITE_ERROR_KINDS_BY_CODE = Object.freeze({
  [OCCURRENCE_UNAVAILABLE_CODE]: INVITE_ERROR_KINDS.dateUnavailable,
})

export const INVITE_ERROR_KINDS_BY_MESSAGE = Object.freeze({
  [INVITE_API_MESSAGES.missingInvite]: INVITE_ERROR_KINDS.invalid,
  [INVITE_API_MESSAGES.expired]: INVITE_ERROR_KINDS.expired,
  [INVITE_API_MESSAGES.statusExpired]: INVITE_ERROR_KINDS.expired,
  [INVITE_API_MESSAGES.statusAccepted]: INVITE_ERROR_KINDS.used,
  [INVITE_API_MESSAGES.statusAccepting]: INVITE_ERROR_KINDS.used,
  [INVITE_API_MESSAGES.statusDeclined]: INVITE_ERROR_KINDS.declined,
  [INVITE_API_MESSAGES.alreadyDeclined]: INVITE_ERROR_KINDS.declined,
  [INVITE_API_MESSAGES.notPending]: INVITE_ERROR_KINDS.used,
  [INVITE_API_MESSAGES.noLongerAvailable]: INVITE_ERROR_KINDS.unavailable,
  [INVITE_API_MESSAGES.calendarNoLongerAvailable]: INVITE_ERROR_KINDS.unavailable,
})

export const INVITE_FORBIDDEN_KINDS_BY_MESSAGE = Object.freeze({
  [INVITE_FORBIDDEN_MESSAGES.calendarUnavailable]: INVITE_ERROR_KINDS.unavailable,
  [INVITE_FORBIDDEN_MESSAGES.senderCannotInvite]: INVITE_ERROR_KINDS.inviterLostAccess,
  [INVITE_FORBIDDEN_MESSAGES.emailNotConfirmed]: INVITE_ERROR_KINDS.emailNotConfirmed,
  [INVITE_API_MESSAGES.notRecipient]: INVITE_ERROR_KINDS.notRecipient,
})

export const INVITE_ERROR_KINDS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: INVITE_ERROR_KINDS.invalid,
  [StatusCodes.UNAUTHORIZED]: INVITE_ERROR_KINDS.unauthorized,
  [StatusCodes.NOT_FOUND]: INVITE_ERROR_KINDS.unavailable,
  [StatusCodes.CONFLICT]: INVITE_ERROR_KINDS.used,
})

export const INVITE_EXPIRY_FORMAT = Object.freeze({ dateStyle: 'medium', timeStyle: 'short' })
