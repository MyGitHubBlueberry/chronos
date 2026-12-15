import { EVENT_FALLBACK_COLOR } from '../calendarView.constants.js'
import { canDeleteEvent } from '../permissions/canDeleteEvent.js'
import { canEditEvent } from '../permissions/canEditEvent.js'
import { resolveEventColor } from './resolveEventColor.js'

export const resolveEventDisplay = (event, { calendar, categories, categoriesById, recurringIds, sessionUserId }) => ({
  category: categoriesById.get(event.categoryId) ?? null,
  color: resolveEventColor(event, { categories, calendarColor: calendar.displayColor }) ?? EVENT_FALLBACK_COLOR,
  isRecurring: event.isRecurring || recurringIds.has(event.id),
  canEdit: canEditEvent(calendar, event, sessionUserId),
  canDelete: canDeleteEvent(calendar, event, sessionUserId),
})
