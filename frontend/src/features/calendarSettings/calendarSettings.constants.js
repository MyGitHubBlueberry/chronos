import { StatusCodes } from 'http-status-codes'
import { CALENDAR_PERMISSION_KEYS } from '../events/events.constants.js'

export const CALENDAR_SETTINGS_ROUTE_PARAMS = Object.freeze({
  calendarId: 'calendarId',
})

export const PERMISSION_KEYS = CALENDAR_PERMISSION_KEYS

export const PERMISSION_NAMES = Object.freeze(Object.keys(CALENDAR_PERMISSION_KEYS))

export const PERMISSIONS = Object.freeze(Object.fromEntries(PERMISSION_NAMES.map((name) => [name, name])))

export const PREFERENCE_FIELDS = Object.freeze({
  color: 'color',
  isHidden: 'is_hidden',
  isMuted: 'is_muted',
  isFavorited: 'is_favorited',
})

export const PREFERENCE_COLOR_FIELD = 'color'

export const PREFERENCE_VIEW_FIELDS = Object.freeze(['preferenceColor', 'isHidden', 'isMuted', 'isFavorited'])

export const INVITE_TYPES = Object.freeze({
  direct: 'DirectInvite',
  joinLink: 'JoinLink',
})

export const INVITE_STATUSES = Object.freeze({
  pending: 'pending',
  accepting: 'accepting',
  accepted: 'accepted',
  declined: 'declined',
  expired: 'expired',
})

export const EMAIL_RECIPIENT_MARKER = '@'

export const JOIN_LINK_BASE_PATH = '/invite'

export const JOIN_LINK_TOKEN_PARAM = 'token'

export const JOIN_LINK_PATH = (token) => `${JOIN_LINK_BASE_PATH}#${new URLSearchParams({ [JOIN_LINK_TOKEN_PARAM]: token })}`

export const CALENDAR_TITLE_MAX_LENGTH = 32

export const MIN_MEMBERS_COUNT = 1

export const LAST_PENDING_MUTATION_COUNT = 1

export const MEMBER_PERMISSIONS_SCOPE = Object.freeze({ id: 'calendar-settings-member-permissions' })

export const PREFERENCES_SCOPE = Object.freeze({ id: 'calendar-settings-preferences' })

export const MAIN_CALENDAR_HIDE_MESSAGE = 'The main calendar cannot be hidden.'

export const CATEGORY_TITLE_IN_USE_MESSAGE = 'A category with this title already exists in this calendar.'

export const USER_NOT_FOUND_MESSAGE = 'User not found.'

export const MEMBER_NOT_FOUND_MESSAGE = 'Member not found.'

export const INVITE_BEING_ACCEPTED_MESSAGE = 'Invitation is being accepted.'

export const INVITE_CONFLICT_CODES = Object.freeze({
  alreadyPending: 'INVITE_ALREADY_PENDING',
  alreadyMember: 'ALREADY_MEMBER',
  alreadyAttendee: 'ALREADY_ATTENDEE',
})

export const INVITE_OCCURRENCE_CODES = Object.freeze({
  notRecurring: 'EVENT_NOT_RECURRING',
  notAnOccurrence: 'NOT_AN_OCCURRENCE',
  cancelled: 'OCCURRENCE_CANCELLED',
})

export const CALENDAR_SETTINGS_ERROR_KEYS = Object.freeze({
  network: 'errors.network',
  invalid: 'errors.invalid',
  forbidden: 'errors.forbidden',
  notFound: 'errors.notFound',
  conflict: 'errors.conflict',
  mainCalendarCannotBeHidden: 'errors.mainCalendarCannotBeHidden',
  categoryTitleInUse: 'errors.categoryTitleInUse',
  userNotFound: 'errors.userNotFound',
  memberNotFound: 'errors.memberNotFound',
  inviteBeingAccepted: 'errors.inviteBeingAccepted',
  inviteAlreadyPending: 'errors.inviteAlreadyPending',
  alreadyMember: 'errors.alreadyMember',
  alreadyAttendee: 'errors.alreadyAttendee',
  eventNotRecurring: 'errors.eventNotRecurring',
  notAnOccurrence: 'errors.notAnOccurrence',
  occurrenceCancelled: 'errors.occurrenceCancelled',
  unknown: 'errors.unknown',
})

export const CALENDAR_SETTINGS_ERROR_KEYS_BY_MESSAGE = Object.freeze({
  [MAIN_CALENDAR_HIDE_MESSAGE]: CALENDAR_SETTINGS_ERROR_KEYS.mainCalendarCannotBeHidden,
  [CATEGORY_TITLE_IN_USE_MESSAGE]: CALENDAR_SETTINGS_ERROR_KEYS.categoryTitleInUse,
  [USER_NOT_FOUND_MESSAGE]: CALENDAR_SETTINGS_ERROR_KEYS.userNotFound,
  [MEMBER_NOT_FOUND_MESSAGE]: CALENDAR_SETTINGS_ERROR_KEYS.memberNotFound,
  [INVITE_BEING_ACCEPTED_MESSAGE]: CALENDAR_SETTINGS_ERROR_KEYS.inviteBeingAccepted,
})

export const CALENDAR_SETTINGS_ERROR_KEYS_BY_CODE = Object.freeze({
  [INVITE_CONFLICT_CODES.alreadyPending]: CALENDAR_SETTINGS_ERROR_KEYS.inviteAlreadyPending,
  [INVITE_CONFLICT_CODES.alreadyMember]: CALENDAR_SETTINGS_ERROR_KEYS.alreadyMember,
  [INVITE_CONFLICT_CODES.alreadyAttendee]: CALENDAR_SETTINGS_ERROR_KEYS.alreadyAttendee,
  [INVITE_OCCURRENCE_CODES.notRecurring]: CALENDAR_SETTINGS_ERROR_KEYS.eventNotRecurring,
  [INVITE_OCCURRENCE_CODES.notAnOccurrence]: CALENDAR_SETTINGS_ERROR_KEYS.notAnOccurrence,
  [INVITE_OCCURRENCE_CODES.cancelled]: CALENDAR_SETTINGS_ERROR_KEYS.occurrenceCancelled,
})

export const INVITE_RECIPIENT_ERROR_KEYS = Object.freeze([
  CALENDAR_SETTINGS_ERROR_KEYS.userNotFound,
  CALENDAR_SETTINGS_ERROR_KEYS.inviteAlreadyPending,
  CALENDAR_SETTINGS_ERROR_KEYS.alreadyMember,
  CALENDAR_SETTINGS_ERROR_KEYS.alreadyAttendee,
])

export const CALENDAR_SETTINGS_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: CALENDAR_SETTINGS_ERROR_KEYS.invalid,
  [StatusCodes.FORBIDDEN]: CALENDAR_SETTINGS_ERROR_KEYS.forbidden,
  [StatusCodes.NOT_FOUND]: CALENDAR_SETTINGS_ERROR_KEYS.notFound,
  [StatusCodes.CONFLICT]: CALENDAR_SETTINGS_ERROR_KEYS.conflict,
})
