import {
  CATEGORY_NOT_IN_CALENDAR_MESSAGE,
  END_BEFORE_START_MESSAGE,
  RECURRENCE_FREQUENCIES,
  RECURRENCE_SCOPES,
  RECURRENCE_START_MISMATCH_MESSAGE,
} from '../events.constants.js'

export const EVENT_FORM_FIELDS = Object.freeze({
  type: 'type',
  title: 'title',
  scope: 'scope',
  isAllDay: 'isAllDay',
  startDate: 'startDate',
  startTime: 'startTime',
  endDate: 'endDate',
  endTime: 'endTime',
  repeat: 'repeat',
  repeatFrequency: 'repeatFrequency',
  repeatInterval: 'repeatInterval',
  repeatWeekdays: 'repeatWeekdays',
  repeatMonthlyMode: 'repeatMonthlyMode',
  repeatYearlyMode: 'repeatYearlyMode',
  repeatEnd: 'repeatEnd',
  repeatUntil: 'repeatUntil',
  repeatCount: 'repeatCount',
  categoryId: 'categoryId',
  color: 'color',
  description: 'description',
})

export const EVENT_FORM_FIELD_ORDER = Object.freeze([
  EVENT_FORM_FIELDS.title,
  EVENT_FORM_FIELDS.startDate,
  EVENT_FORM_FIELDS.startTime,
  EVENT_FORM_FIELDS.endDate,
  EVENT_FORM_FIELDS.endTime,
  EVENT_FORM_FIELDS.repeat,
  EVENT_FORM_FIELDS.repeatFrequency,
  EVENT_FORM_FIELDS.repeatInterval,
  EVENT_FORM_FIELDS.repeatEnd,
  EVENT_FORM_FIELDS.repeatCount,
  EVENT_FORM_FIELDS.repeatUntil,
  EVENT_FORM_FIELDS.categoryId,
  EVENT_FORM_FIELDS.color,
  EVENT_FORM_FIELDS.description,
])

export const EVENT_DATE_FIELDS = Object.freeze([
  EVENT_FORM_FIELDS.isAllDay,
  EVENT_FORM_FIELDS.startDate,
  EVENT_FORM_FIELDS.startTime,
  EVENT_FORM_FIELDS.endDate,
  EVENT_FORM_FIELDS.endTime,
])

export const EVENT_TEXT_FIELDS = Object.freeze([
  EVENT_FORM_FIELDS.title,
  EVENT_FORM_FIELDS.description,
  EVENT_FORM_FIELDS.categoryId,
  EVENT_FORM_FIELDS.color,
])

export const EVENT_TITLE_MAX_LENGTH = 200

export const EVENT_DESCRIPTION_MAX_LENGTH = 10_000

export const EVENT_COLOR_PATTERN = /^#[a-f\d]{6}$/i

export const EVENT_COLOR_FIELD_FALLBACK = 'var(--color-text-secondary)'

export const EVENT_DEFAULT_DURATION_MINUTES = 60

export const REPEAT_NONE = 'none'

export const REPEAT_CUSTOM = 'custom'

export const REPEAT_OPTIONS = Object.freeze([
  REPEAT_NONE,
  RECURRENCE_FREQUENCIES.daily,
  RECURRENCE_FREQUENCIES.weekly,
  RECURRENCE_FREQUENCIES.monthly,
  RECURRENCE_FREQUENCIES.yearly,
  REPEAT_CUSTOM,
])

export const REPEAT_LABEL_KEYS = Object.freeze({
  [REPEAT_NONE]: 'form.repeat.none',
  [RECURRENCE_FREQUENCIES.daily]: 'form.repeat.daily',
  [RECURRENCE_FREQUENCIES.weekly]: 'form.repeat.weekly',
  [RECURRENCE_FREQUENCIES.monthly]: 'form.repeat.monthly',
  [RECURRENCE_FREQUENCIES.yearly]: 'form.repeat.yearly',
  [REPEAT_CUSTOM]: 'form.repeat.custom',
})

export const MONTHLY_SKIP_FROM_DAY = 29

export const DEFAULT_RECURRENCE_INTERVAL = 1

export const EVENT_SCOPE_OPTIONS = Object.freeze([RECURRENCE_SCOPES.this, RECURRENCE_SCOPES.thisAndFuture, RECURRENCE_SCOPES.all])

export const DELETE_SCOPE_HINT_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'delete.scopeHints.this',
  [RECURRENCE_SCOPES.thisAndFuture]: 'delete.scopeHints.thisAndFuture',
  [RECURRENCE_SCOPES.all]: 'delete.scopeHints.all',
})

export const DELETE_CONFIRM_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'delete.confirmThis',
  [RECURRENCE_SCOPES.thisAndFuture]: 'delete.confirmThisAndFuture',
  [RECURRENCE_SCOPES.all]: 'delete.confirmAll',
})

export const EVENT_FORM_TITLE_KEYS = Object.freeze({
  create: 'form.createTitle',
  edit: 'form.editTitle',
})

export const EVENT_FORM_ERROR_KEYS = Object.freeze({
  titleRequired: 'form.errors.titleRequired',
  titleTooLong: 'form.errors.titleTooLong',
  titleInvalid: 'form.errors.titleInvalid',
  dateRequired: 'form.errors.dateRequired',
  timeRequired: 'form.errors.timeRequired',
  startInvalid: 'form.errors.startInvalid',
  endBeforeStart: 'form.errors.endBeforeStart',
  descriptionTooLong: 'form.errors.descriptionTooLong',
  categoryMissing: 'form.errors.categoryMissing',
  colorInvalid: 'form.errors.colorInvalid',
  timeSkipped: 'form.errors.timeSkipped',
  tooLong: 'form.errors.tooLong',
  seriesDayChanged: 'form.errors.seriesDayChanged',
  repeatStartMismatch: 'form.repeat.errors.startMismatch',
  repeatInvalid: 'form.repeat.errors.invalid',
})

export const EVENT_DIALOG_KINDS = Object.freeze({
  create: 'create',
  edit: 'edit',
  remove: 'remove',
})

export const EVENT_STATUS_KEYS = Object.freeze({
  create: 'status.created',
  edit: 'status.saved',
  remove: 'status.deleted',
})

export const EVENT_STATUS_CLEAR_DELAY_MS = 8_000

export const EVENT_KEY_ATTRIBUTE = 'data-event-key'

export const EVENT_ID_ATTRIBUTE = 'data-event-id'

export const ALL_DAY_FALLBACK_HOUR = 9

export const DATE_LABEL_KEYS = Object.freeze({
  arrangement: Object.freeze({
    startDate: 'form.dates.startDate',
    startTime: 'form.dates.startTime',
    endDate: 'form.dates.endDate',
    endTime: 'form.dates.endTime',
  }),
  task: Object.freeze({ startDate: 'form.dates.dueDate', startTime: 'form.dates.dueTime' }),
  reminder: Object.freeze({ startDate: 'form.dates.remindDate', startTime: 'form.dates.remindTime' }),
})

export const EVENT_START_FIELDS = Object.freeze([EVENT_FORM_FIELDS.isAllDay, EVENT_FORM_FIELDS.startDate, EVENT_FORM_FIELDS.startTime])

export const EVENT_MAX_LENGTH_BY_FIELD = Object.freeze({
  [EVENT_FORM_FIELDS.title]: EVENT_TITLE_MAX_LENGTH,
  [EVENT_FORM_FIELDS.description]: EVENT_DESCRIPTION_MAX_LENGTH,
})

export const SERVER_FIELD_BY_MESSAGE = Object.freeze({
  [END_BEFORE_START_MESSAGE]: 'end_at',
  [CATEGORY_NOT_IN_CALENDAR_MESSAGE]: 'category',
  [RECURRENCE_START_MISMATCH_MESSAGE]: 'recurrence_start',
})

export const CLOSED_EVENT_DIALOG = Object.freeze({ session: 0, open: false })

export const MIDNIGHT_TIME_KEY = '00:00'

export const LAST_TIME_KEY_OF_DAY = '23:59'

export const MAX_EVENT_DURATION_DAYS = 366

export const EVENT_DAY_FIELDS = Object.freeze([EVENT_FORM_FIELDS.startDate, EVENT_FORM_FIELDS.endDate])

export const ANCHOR_HINT_KEYS = Object.freeze({
  [RECURRENCE_FREQUENCIES.weekly]: 'form.repeatAnchor.weekly',
  [RECURRENCE_FREQUENCIES.monthly]: 'form.repeatAnchor.monthly',
  [RECURRENCE_FREQUENCIES.yearly]: 'form.repeatAnchor.yearly',
})

export const EDIT_SCOPE_HINT_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'form.scopeHints.this',
  [RECURRENCE_SCOPES.thisAndFuture]: 'form.scopeHints.thisAndFuture',
  [RECURRENCE_SCOPES.all]: 'form.scopeHints.all',
})

export const STAGED_REMINDER_SCOPE_OPTIONS = Object.freeze([RECURRENCE_SCOPES.this, RECURRENCE_SCOPES.all])

export const REMINDER_SCOPE_OPTIONS = Object.freeze([
  RECURRENCE_SCOPES.this,
  RECURRENCE_SCOPES.thisAndFuture,
  RECURRENCE_SCOPES.all,
])

export const REMINDER_SCOPE_HINT_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'reminders.scopeHints.this',
  [RECURRENCE_SCOPES.thisAndFuture]: 'reminders.scopeHints.thisAndFuture',
  [RECURRENCE_SCOPES.all]: 'reminders.scopeHints.all',
})

export const DELETED_STATUS_KEYS = Object.freeze({
  [RECURRENCE_SCOPES.this]: 'status.deletedThis',
  [RECURRENCE_SCOPES.thisAndFuture]: 'status.deletedThisAndFuture',
  [RECURRENCE_SCOPES.all]: 'status.deletedAll',
})

export const FILTER_NOTICE_KEYS = Object.freeze({
  createdInCategory: 'filterNotice.createdInCategory',
  created: 'filterNotice.created',
  saved: 'filterNotice.saved',
})

export const PEEK_SELECTORS = Object.freeze({
  dialog: 'dialog',
  firstButton: 'button',
})

export const DATE_LOCK_HINT_KEYS = Object.freeze({
  relativeReminder: 'form.hints.relativeReminder',
  all: 'form.hints.datesLockedAll',
  following: 'form.hints.datesLockedFollowing',
  allDayThis: 'form.hints.allDayLockedThis',
})

export const FILTER_NOTICE_ACTION_ATTRIBUTE = 'data-filter-notice-action'

export const FILTER_NOTICE_ACTION_SELECTOR = `[${FILTER_NOTICE_ACTION_ATTRIBUTE}]`
