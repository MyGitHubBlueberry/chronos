import { EVENT_TYPES } from '../features/events/events.constants.js'

export const SHOWCASE_MONTH_GRID = Object.freeze({
  monthKey: '2026-12-01',
  todayKey: '2026-12-15',
  calendarId: 'showcase-calendar',
  sessionUserId: 'showcase-user',
})

export const SHOWCASE_MONTH_CALENDAR = Object.freeze({
  id: SHOWCASE_MONTH_GRID.calendarId,
  displayColor: '#0071e3',
  isReadOnly: false,
  isOwner: true,
  isMember: true,
  permissions: Object.freeze({ canEditEvents: true, canDeleteEvents: true }),
})

export const SHOWCASE_MONTH_CATEGORIES = Object.freeze([
  { id: 'work', color: '#5856d6' },
  { id: 'personal', color: 'var(--color-success)' },
  { id: 'family', color: 'var(--color-warning)' },
  { id: 'health', color: 'var(--color-error)' },
])

export const SHOWCASE_MONTH_ALL_DAY = Object.freeze([
  { id: 'lateNovember', from: '2026-11-27', to: '2026-12-01', categoryId: 'family' },
  { id: 'offsite', from: '2026-12-02', to: '2026-12-04', categoryId: 'work' },
  { id: 'conference', from: '2026-12-10', to: '2026-12-16', categoryId: 'work' },
  { id: 'holidays', from: '2026-12-24', to: '2026-12-26', categoryId: 'family', isHolidayEvent: true },
  { id: 'yearEnd', from: '2026-12-28', to: '2026-12-28', categoryId: 'work' },
  { id: 'hebrewTrip', from: '2026-12-30', to: '2027-01-02', categoryId: 'personal' },
])

export const SHOWCASE_MONTH_TIMED = Object.freeze([
  { id: 'nightShift', type: EVENT_TYPES.arrangement, from: ['2026-12-08', '22:00'], to: ['2026-12-09', '06:00'], categoryId: 'health' },
  { id: 'hackathon', type: EVENT_TYPES.arrangement, from: ['2026-12-17', '18:00'], to: ['2026-12-19', '12:00'], categoryId: 'work' },
  { id: 'standup', type: EVENT_TYPES.arrangement, from: ['2026-12-15', '09:00'], to: ['2026-12-15', '09:15'], categoryId: 'work', isRecurring: true },
  { id: 'design', type: EVENT_TYPES.arrangement, from: ['2026-12-15', '10:00'], to: ['2026-12-15', '11:00'], categoryId: 'work' },
  { id: 'oneOnOne', type: EVENT_TYPES.arrangement, from: ['2026-12-15', '10:30'], to: ['2026-12-15', '11:30'], categoryId: 'work' },
  { id: 'lunch', type: EVENT_TYPES.arrangement, from: ['2026-12-15', '12:30'], to: ['2026-12-15', '13:30'], categoryId: 'personal' },
  { id: 'planning', type: EVENT_TYPES.arrangement, from: ['2026-12-15', '14:00'], to: ['2026-12-15', '15:00'], categoryId: 'work' },
  { id: 'expenses', type: EVENT_TYPES.task, from: ['2026-12-15', '17:00'], categoryId: 'work' },
  { id: 'callMom', type: EVENT_TYPES.reminder, from: ['2026-12-15', '18:00'], categoryId: 'family' },
  { id: 'kickoff', type: EVENT_TYPES.arrangement, from: ['2026-12-03', '14:00'], to: ['2026-12-03', '15:00'], categoryId: 'work' },
  { id: 'passport', type: EVENT_TYPES.task, from: ['2026-12-07', '09:00'], categoryId: 'personal', isDone: true },
  { id: 'rent', type: EVENT_TYPES.reminder, from: ['2026-12-11', '09:00'], categoryId: 'personal' },
  { id: 'dentist', type: EVENT_TYPES.arrangement, from: ['2026-12-18', '16:00'], to: ['2026-12-18', '16:45'], categoryId: 'health' },
  { id: 'flights', type: EVENT_TYPES.task, from: ['2026-12-21', '10:00'], categoryId: 'personal' },
  { id: 'arabic', type: EVENT_TYPES.arrangement, from: ['2026-12-22', '15:00'], to: ['2026-12-22', '16:00'], categoryId: 'work' },
  { id: 'dinner', type: EVENT_TYPES.arrangement, from: ['2026-12-24', '19:00'], to: ['2026-12-24', '22:00'], categoryId: 'family' },
])

export const SHOWCASE_MONTH_RECURRING = Object.freeze({
  id: 'gym',
  categoryId: 'health',
  time: '07:00',
  durationMs: 3_600_000,
  dayKeys: Object.freeze(['2026-12-07', '2026-12-14', '2026-12-21', '2026-12-28']),
})
