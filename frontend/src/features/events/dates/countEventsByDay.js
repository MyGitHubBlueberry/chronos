import { addDays } from './addDays.js'
import { calendarDaysBetween } from './calendarDaysBetween.js'
import { lastMomentOf } from './lastMomentOf.js'
import { startOfDay } from './startOfDay.js'
import { toDayKey } from './toDayKey.js'

const later = (a, b) => (a > b ? a : b)

const earlier = (a, b) => (a < b ? a : b)

export const countEventsByDay = (events, from, to) => {
  const firstDay = startOfDay(from)
  const lastDay = addDays(startOfDay(to), -1)

  return events.reduce((counts, event) => {
    const start = later(startOfDay(event.start), firstDay)
    const end = earlier(startOfDay(lastMomentOf(event)), lastDay)
    const dayCount = calendarDaysBetween(start, end) + 1

    Array.from({ length: Math.max(dayCount, 0) }, (_, index) => toDayKey(addDays(start, index))).forEach((dayKey) =>
      counts.set(dayKey, (counts.get(dayKey) ?? 0) + 1),
    )

    return counts
  }, new Map())
}
