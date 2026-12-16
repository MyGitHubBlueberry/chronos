import { StatusCodes } from 'http-status-codes'

export const SEEN_SEARCH_PARAM = 'seen'

export const SEEN_SEARCH_PARAM_ON = '1'

export const UNREAD_COUNT_STALE_TIME_MS = 30_000

export const NOTIFICATIONS_REFETCH_INTERVAL_MS = 60_000

export const NOTIFICATIONS_SESSION_REQUIRED_MESSAGE = 'Notifications require a session.'

export const NOTIFICATIONS_PREFETCH_STALE_TIME_MS = 30_000

export const NOTIFICATION_TYPES = Object.freeze({
  inviteReceived: 'invite_received',
  inviteAccepted: 'invite_accepted',
  inviteDeclined: 'invite_declined',
  inviteRevoked: 'invite_revoked',
  memberJoined: 'member_joined',
  memberRemoved: 'member_removed',
  permissionsChanged: 'permissions_changed',
  calendarArchived: 'calendar_archived',
  calendarDeleted: 'calendar_deleted',
  eventCreated: 'event_created',
  eventUpdated: 'event_updated',
  eventCancelled: 'event_cancelled',
  reminderDue: 'reminder_due',
  eventUpcoming: 'event_upcoming',
})

export const NOTIFICATION_GROUPS = Object.freeze({
  invites: 'invites',
  calendarUpdates: 'calendarUpdates',
  reminders: 'reminders',
})

export const NOTIFICATION_GROUP_ALL = 'all'

export const NOTIFICATION_GROUP_ORDER = Object.freeze([
  NOTIFICATION_GROUP_ALL,
  NOTIFICATION_GROUPS.invites,
  NOTIFICATION_GROUPS.calendarUpdates,
  NOTIFICATION_GROUPS.reminders,
])

export const NOTIFICATION_GROUP_BY_TYPE = Object.freeze({
  [NOTIFICATION_TYPES.inviteReceived]: NOTIFICATION_GROUPS.invites,
  [NOTIFICATION_TYPES.inviteAccepted]: NOTIFICATION_GROUPS.invites,
  [NOTIFICATION_TYPES.inviteDeclined]: NOTIFICATION_GROUPS.invites,
  [NOTIFICATION_TYPES.inviteRevoked]: NOTIFICATION_GROUPS.invites,
  [NOTIFICATION_TYPES.memberJoined]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.memberRemoved]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.permissionsChanged]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.calendarArchived]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.calendarDeleted]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.eventCreated]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.eventUpdated]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.eventCancelled]: NOTIFICATION_GROUPS.calendarUpdates,
  [NOTIFICATION_TYPES.reminderDue]: NOTIFICATION_GROUPS.reminders,
  [NOTIFICATION_TYPES.eventUpcoming]: NOTIFICATION_GROUPS.reminders,
})

export const DATED_DESCRIPTION_NOTIFICATION_TYPES = new Set([NOTIFICATION_TYPES.eventCancelled])

export const FALLBACK_NOTIFICATION_GROUP = NOTIFICATION_GROUPS.calendarUpdates

export const NOTIFICATION_REF_TYPES = Object.freeze({
  invite: 'Invite',
  event: 'Event',
  calendar: 'Calendar',
})

export const INVITE_DECISIONS = Object.freeze({
  accept: 'accept',
  decline: 'decline',
})

export const INVITE_RESPONSE_DECISIONS = Object.freeze({
  accepted: INVITE_DECISIONS.accept,
  declined: INVITE_DECISIONS.decline,
})

export const STALE_INVITE_STATUSES = Object.freeze([StatusCodes.NOT_FOUND, StatusCodes.CONFLICT])

export const INVITE_FORBIDDEN_MESSAGES = Object.freeze({
  calendarUnavailable: 'Cannot join holiday or archived calendars.',
  senderCannotInvite: 'The sender can no longer invite users to this calendar.',
  emailNotConfirmed: 'Please, verify your email.',
})

export const OCCURRENCE_UNAVAILABLE_CODE = 'OCCURRENCE_UNAVAILABLE'

export const STALE_INVITE_FORBIDDEN_MESSAGES = Object.freeze([
  INVITE_FORBIDDEN_MESSAGES.calendarUnavailable,
  INVITE_FORBIDDEN_MESSAGES.senderCannotInvite,
])

export const NOTIFICATION_ERROR_KEYS = Object.freeze({
  network: 'errors.network',
  invalid: 'errors.invalid',
  forbidden: 'errors.forbidden',
  notFound: 'errors.notFound',
  inviteNoLongerPending: 'errors.inviteNoLongerPending',
  calendarUnavailable: 'errors.calendarUnavailable',
  senderCannotInvite: 'errors.senderCannotInvite',
  emailNotConfirmed: 'errors.emailNotConfirmed',
  dateUnavailable: 'errors.dateUnavailable',
  unknown: 'errors.unknown',
})

export const NOTIFICATION_ERROR_KEYS_BY_CODE = Object.freeze({
  [OCCURRENCE_UNAVAILABLE_CODE]: NOTIFICATION_ERROR_KEYS.dateUnavailable,
})

export const NOTIFICATION_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: NOTIFICATION_ERROR_KEYS.invalid,
  [StatusCodes.FORBIDDEN]: NOTIFICATION_ERROR_KEYS.forbidden,
  [StatusCodes.NOT_FOUND]: NOTIFICATION_ERROR_KEYS.notFound,
  [StatusCodes.CONFLICT]: NOTIFICATION_ERROR_KEYS.inviteNoLongerPending,
})

export const NOTIFICATION_ERROR_KEYS_BY_FORBIDDEN_MESSAGE = Object.freeze({
  [INVITE_FORBIDDEN_MESSAGES.calendarUnavailable]: NOTIFICATION_ERROR_KEYS.calendarUnavailable,
  [INVITE_FORBIDDEN_MESSAGES.senderCannotInvite]: NOTIFICATION_ERROR_KEYS.senderCannotInvite,
  [INVITE_FORBIDDEN_MESSAGES.emailNotConfirmed]: NOTIFICATION_ERROR_KEYS.emailNotConfirmed,
})

export const NOTIFICATION_CALENDAR_LINKS_ENABLED = true

export const NOTIFICATION_TYPES_WITHOUT_CALENDAR_LINK = Object.freeze([
  NOTIFICATION_TYPES.inviteReceived,
  NOTIFICATION_TYPES.inviteRevoked,
  NOTIFICATION_TYPES.memberRemoved,
  NOTIFICATION_TYPES.calendarDeleted,
])

export const NOTIFICATION_ROW_FOCUSABLE_SELECTOR = 'a[href], button'

export const NOTIFICATIONS_CLOCK_TICK_MS = 60_000

export const RELATIVE_TIME_UNITS_MS = Object.freeze({
  minute: 60_000,
  hour: 3_600_000,
  day: 86_400_000,
})

export const RELATIVE_TIME_FORMAT_OPTIONS = Object.freeze({ numeric: 'auto', style: 'narrow' })

export const DATE_SAME_YEAR_FORMAT_OPTIONS = Object.freeze({ month: 'short', day: 'numeric' })

export const DATE_OTHER_YEAR_FORMAT_OPTIONS = Object.freeze({ month: 'short', day: 'numeric', year: 'numeric' })

export const DATE_TIME_FULL_FORMAT_OPTIONS = Object.freeze({ dateStyle: 'full', timeStyle: 'short' })

export const LIVE_REGION_READY_DELAY_MS = 150

export const ACTOR_NAME_NOTIFICATION_TYPES = new Set([
  NOTIFICATION_TYPES.inviteAccepted,
  NOTIFICATION_TYPES.inviteDeclined,
  NOTIFICATION_TYPES.memberJoined,
])
