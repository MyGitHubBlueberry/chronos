import { EVENT_TYPES } from '../features/events/events.constants.js'

export const EVENT_SEARCH_SHOWCASE_PARAM = 'calendarId'

export const EVENT_SEARCH_SHOWCASE_MINUTE_MS = 60_000

export const EVENT_SEARCH_SHOWCASE_HOUR_MINUTES = 60

export const EVENT_SEARCH_SHOWCASE_CALENDAR = Object.freeze({
  id: 'showcase-calendar',
  displayColor: '#0a84ff',
  isReadOnly: false,
  isOwner: true,
  isMember: true,
  permissions: { canEditEvents: true, canDeleteEvents: true },
})

export const EVENT_SEARCH_SHOWCASE_STATES = Object.freeze({
  data: 'data',
  loading: 'loading',
  error: 'error',
})

export const EVENT_SEARCH_SHOWCASE_ERROR_KEY = 'errors.network'

export const EVENT_SEARCH_SHOWCASE_CATEGORIES = Object.freeze([
  { id: 'work', color: '#5856d6' },
  { id: 'personal', color: '#ff9f0a' },
])

export const EVENT_SEARCH_SHOWCASE_SERIES = Object.freeze({
  standup: { everyDays: 1, fromDay: -30, toDay: 30, hour: 9, minutes: 15, categoryId: 'work' },
  gym: { everyDays: 2, fromDay: -60, toDay: 70, hour: 18, minutes: 60, categoryId: 'personal', isSeries: false },
})

export const EVENT_SEARCH_SHOWCASE_SINGLES = Object.freeze([
  { copyKey: 'review', day: 3, hour: 14, minutes: 90, categoryId: 'work' },
  { copyKey: 'cafe', day: 0, hour: 16, minutes: 45, categoryId: 'personal' },
  { copyKey: 'dentist', day: -12, hour: 8, minutes: 30, type: EVENT_TYPES.reminder },
  { copyKey: 'trip', day: 20, allDayLength: 4, categoryId: 'personal' },
  { copyKey: 'taxes', day: 5, hour: 10, type: EVENT_TYPES.task },
  { copyKey: 'passport', day: -3, hour: 9, type: EVENT_TYPES.task, isDone: true },
  { copyKey: 'conference', day: -2, allDayLength: 5, categoryId: 'work' },
  { copyKey: 'birthday', day: -40, allDayLength: 1, categoryId: 'personal' },
  { copyKey: 'hebrew', day: 1, hour: 11, minutes: 60, categoryId: 'work' },
])

export const EVENT_SEARCH_SHOWCASE_FRAME_STYLE = {
  display: 'flex',
  alignItems: 'center',
  gap: 'var(--spacing-md)',
  padding: 'var(--spacing-md) var(--spacing-lg)',
  border: '1px solid var(--color-border)',
  borderRadius: 'var(--radius-lg)',
  backgroundColor: 'var(--color-background)',
}

export const EVENT_SEARCH_SHOWCASE_TITLE_STYLE = {
  flex: 1,
  minInlineSize: 0,
  fontSize: 'var(--font-size-h3)',
}

export const EVENT_SEARCH_SHOWCASE_NOTE_STYLE = {
  color: 'var(--color-text-secondary)',
  fontSize: 'var(--font-size-footnote)',
}
