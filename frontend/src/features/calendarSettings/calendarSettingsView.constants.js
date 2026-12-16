import { StatusCodes } from 'http-status-codes'
import { CALENDAR_COLORS } from '../calendar/calendar.constants.js'
import { RECURRENCE_SCOPES } from '../events/events.constants.js'
import { INVITE_TYPES, PERMISSIONS } from './calendarSettings.constants.js'

export const SETTINGS_MISSING_STATUSES = Object.freeze([StatusCodes.BAD_REQUEST, StatusCodes.FORBIDDEN, StatusCodes.NOT_FOUND])

export const SETTINGS_FALLBACK_COLOR = 'var(--color-border-strong)'

export const SETTINGS_COLORS = CALENDAR_COLORS

export const SETTINGS_DEFAULT_COLOR = CALENDAR_COLORS[0].value

export const SETTINGS_DATE_FORMAT = Object.freeze({ month: 'short', day: 'numeric', year: 'numeric' })

export const PERMISSION_GROUPS = Object.freeze([
  {
    id: 'calendar',
    labelKey: 'permissionGroups.calendar',
    names: [PERMISSIONS.canInviteUsers, PERMISSIONS.canManageMembers, PERMISSIONS.canEditCalendar, PERMISSIONS.canManageCategories],
  },
  {
    id: 'events',
    labelKey: 'permissionGroups.events',
    names: [PERMISSIONS.canCreateEvents, PERMISSIONS.canEditEvents, PERMISSIONS.canDeleteEvents],
  },
])

export const CALENDAR_FORM_FIELDS = Object.freeze({
  title: 'title',
  description: 'description',
  color: 'color',
})

export const CATEGORY_FORM_FIELDS = Object.freeze({
  title: 'title',
  color: 'color',
})

export const CATEGORY_TITLE_MAX_LENGTH = 32

export const INVITE_FORM_FIELDS = Object.freeze({
  recipient: 'recipient',
  expiresOn: 'expiresOn',
})

export const INVITE_MODES = Object.freeze([INVITE_TYPES.direct, INVITE_TYPES.joinLink])

export const INVITE_MODE_LABEL_KEYS = Object.freeze({
  [INVITE_TYPES.direct]: 'inviteDialog.modes.direct',
  [INVITE_TYPES.joinLink]: 'inviteDialog.modes.joinLink',
})

export const INVITE_SCOPE_OPTIONS = Object.freeze([RECURRENCE_SCOPES.this, RECURRENCE_SCOPES.all])

export const INVITE_SCOPE_LABEL_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'eventInvite.scopes.this',
  [RECURRENCE_SCOPES.all]: 'eventInvite.scopes.all',
})

export const INVITE_SCOPE_HINT_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'eventInvite.scopeHints.this',
  [RECURRENCE_SCOPES.all]: 'eventInvite.scopeHints.all',
})

export const INVITE_SENT_KEYS = Object.freeze({
  once: 'eventInvite.sent.once',
  [RECURRENCE_SCOPES.this]: 'eventInvite.sent.this',
  [RECURRENCE_SCOPES.all]: 'eventInvite.sent.all',
})

export const INVITE_LOGIN_MIN_LENGTH = 3

export const INVITE_LOGIN_MAX_LENGTH = 32

export const INVITE_EMAIL_MAX_LENGTH = 254

export const JOIN_LINK_DEFAULT_DAYS = 7

export const COPY_STATES = Object.freeze({
  idle: 'idle',
  copied: 'copied',
  failed: 'failed',
})

export const SETTINGS_DIALOGS = Object.freeze({
  none: 'none',
  manage: 'manage',
  remove: 'remove',
  create: 'create',
  edit: 'edit',
  delete: 'delete',
  leave: 'leave',
  invite: 'invite',
})

export const FIELD_ERROR_KEYS = Object.freeze({
  titleRequired: 'fieldErrors.titleRequired',
  titleTooLong: 'fieldErrors.titleTooLong',
  colorRequired: 'fieldErrors.colorRequired',
  recipientRequired: 'fieldErrors.recipientRequired',
  emailInvalid: 'fieldErrors.emailInvalid',
  loginInvalid: 'fieldErrors.loginInvalid',
  expiryRequired: 'fieldErrors.expiryRequired',
  expiryInPast: 'fieldErrors.expiryInPast',
  confirmMismatch: 'fieldErrors.confirmMismatch',
})

export const PREFERENCE_SWITCHES = Object.freeze([
  { field: 'isFavorited', labelKey: 'preferences.favorite' },
  { field: 'isMuted', labelKey: 'preferences.muted' },
  { field: 'isHidden', labelKey: 'preferences.hidden' },
])

export const HIDDEN_PREFERENCE_FIELD = 'isHidden'

export const META_SEPARATOR = ' · '

export const INVITE_EXPIRY_TICK_MS = 60_000

export const ROW_ACTION_ATTRIBUTE = 'data-row-action'

export const FOCUS_FALLBACK_ATTRIBUTE = 'data-focus-fallback'

export const ROW_ACTION_SELECTOR = (id) => `[${ROW_ACTION_ATTRIBUTE}="${CSS.escape(id)}"]`

export const FOCUS_FALLBACK_SELECTOR = `[${FOCUS_FALLBACK_ATTRIBUTE}]`

export const RESET_PREFERENCE_COLOR = ''
