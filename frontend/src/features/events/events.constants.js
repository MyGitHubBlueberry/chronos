import { StatusCodes } from 'http-status-codes'

export const EVENT_TYPES = Object.freeze({
  arrangement: 'arrangement',
  reminder: 'reminder',
  task: 'task',
})

export const EVENT_TYPE_VALUES = Object.freeze(Object.values(EVENT_TYPES))

export const EVENT_TYPE_LABEL_KEYS = Object.freeze({
  [EVENT_TYPES.arrangement]: 'types.arrangement',
  [EVENT_TYPES.reminder]: 'types.reminder',
  [EVENT_TYPES.task]: 'types.task',
})

export const EVENT_TYPE_PLURAL_KEYS = Object.freeze({
  [EVENT_TYPES.arrangement]: 'typesPlural.arrangement',
  [EVENT_TYPES.reminder]: 'typesPlural.reminder',
  [EVENT_TYPES.task]: 'typesPlural.task',
})

export const REMINDER_ANCHORS = Object.freeze({
  absolute: 'absolute',
  beforeStart: 'before_start',
  afterStart: 'after_start',
  beforeEnd: 'before_end',
  afterEnd: 'after_end',
})

export const REMINDER_OFFSET_UNITS = Object.freeze({
  minutes: 'minutes',
  hours: 'hours',
  days: 'days',
})

export const RECURRENCE_FREQUENCIES = Object.freeze({
  daily: 'daily',
  weekly: 'weekly',
  monthly: 'monthly',
  yearly: 'yearly',
})

export const RECURRENCE_END_MODES = Object.freeze({
  never: 'never',
  count: 'count',
  until: 'until',
})

export const RECURRENCE_MODES = Object.freeze({
  dayOfMonth: 'day_of_month',
  weekdayOrdinal: 'weekday_ordinal',
  date: 'date',
})

export const RECURRENCE_ORDINALS = Object.freeze(['first', 'second', 'third', 'fourth', 'fifth', 'last'])

export const RECURRENCE_SCOPES = Object.freeze({
  this: 'this',
  thisAndFuture: 'this_and_future',
  all: 'all',
})

export const RECURRENCE_SCOPE_LABEL_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'scopes.this',
  [RECURRENCE_SCOPES.thisAndFuture]: 'scopes.thisAndFuture',
  [RECURRENCE_SCOPES.all]: 'scopes.all',
})

export const PAYLOAD_MODES = Object.freeze({
  create: 'create',
  update: 'update',
  occurrence: 'occurrence',
})

const COMMON_PAYLOAD_KEYS = ['title', 'description', 'start_at', 'end_at', 'is_all_day', 'color', 'category']

export const PAYLOAD_KEYS_BY_MODE = Object.freeze({
  [PAYLOAD_MODES.create]: Object.freeze([
    ...COMMON_PAYLOAD_KEYS,
    'type',
    'recurrence',
    'duration_minutes',
    'is_done',
    'related_event',
    'related_occurrence_start_at',
    'anchor',
    'offset',
    'offset_unit',
  ]),
  [PAYLOAD_MODES.update]: Object.freeze([
    ...COMMON_PAYLOAD_KEYS,
    'duration_minutes',
    'is_done',
    'related_event',
    'related_occurrence_start_at',
    'anchor',
    'offset',
    'offset_unit',
  ]),
  [PAYLOAD_MODES.occurrence]: Object.freeze(['title', 'description', 'start_at', 'end_at', 'color', 'category', 'is_cancelled']),
})

export const PAYLOAD_NON_NULLABLE_KEYS = Object.freeze(['color'])

export const OCCURRENCE_PAYLOAD_NEEDS_EVENT_MESSAGE = 'Occurrence payloads need the original event to know whether it is all day.'

export const CALENDAR_PERMISSION_KEYS = Object.freeze({
  canCreateEvents: 'can_create_events',
  canEditEvents: 'can_edit_events',
  canDeleteEvents: 'can_delete_events',
  canInviteUsers: 'can_invite_users',
  canManageMembers: 'can_manage_members',
  canEditCalendar: 'can_edit_calendar',
  canManageCategories: 'can_manage_categories',
})

export const EVENTS_ROUTE_PARAMS = Object.freeze({
  calendarId: 'calendarId',
})

export const CALENDAR_FALLBACK_TIME_ZONE = 'UTC'

export const OBJECT_ID_PATTERN = /^[a-f\d]{24}$/i

export const CALENDAR_VIEW_PARAMS = Object.freeze({
  date: 'date',
  category: 'category',
  type: 'type',
  view: 'view',
})

export const READ_ONLY_CALENDAR_MESSAGE = 'Events in holiday or archived calendars cannot be changed.'

export const CATEGORY_TITLE_IN_USE_MESSAGE = 'A category with this title already exists in this calendar.'

export const EVENT_ERROR_KEYS = Object.freeze({
  network: 'errors.network',
  invalid: 'errors.invalid',
  forbidden: 'errors.forbidden',
  readOnlyCalendar: 'errors.readOnlyCalendar',
  notFound: 'errors.notFound',
  categoryTitleInUse: 'errors.categoryTitleInUse',
  conflict: 'errors.conflict',
  unknown: 'errors.unknown',
})

export const EVENT_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: EVENT_ERROR_KEYS.invalid,
  [StatusCodes.FORBIDDEN]: EVENT_ERROR_KEYS.forbidden,
  [StatusCodes.NOT_FOUND]: EVENT_ERROR_KEYS.notFound,
  [StatusCodes.CONFLICT]: EVENT_ERROR_KEYS.conflict,
})

export const END_BEFORE_START_MESSAGE = 'End must be after start.'

export const RECURRENCE_START_MISMATCH_MESSAGE = 'start_at does not match the recurrence pattern.'

export const CATEGORY_NOT_IN_CALENDAR_MESSAGE = 'Category does not belong to the calendar.'

export const EVENT_ATTENDEE_ERROR_CODES = Object.freeze({
  missing: 'MISSING_ATTENDEE',
})
