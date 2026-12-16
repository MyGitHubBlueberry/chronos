import { toDayKey } from './dates/toDayKey.js'
import { EVENT_ARRIVAL_STATE_KEY } from './newEvent.constants.js'
import { toCalendarViewPath } from './toCalendarViewPath.js'

export const toCreatedEventLocation = (calendarId, { view, category, type }, saved) => ({
  to: toCalendarViewPath(calendarId, {
    date: saved.start,
    view,
    category: saved.categoryId === category ? category : null,
    type: saved.type === type ? type : null,
  }),
  state: {
    [EVENT_ARRIVAL_STATE_KEY]: {
      kind: saved.kind,
      title: saved.title,
      eventId: saved.eventId ?? null,
      dayKey: toDayKey(saved.start),
      reminderFailureCount: saved.reminderFailureCount ?? 0,
    },
  },
})
