import { addDays } from '../features/events/dates/addDays.js'
import { parseDayKey } from '../features/events/dates/parseDayKey.js'
import { EVENT_TYPES } from '../features/events/events.constants.js'
import { SHOWCASE_YEAR_DAY_COUNTS, SHOWCASE_YEAR_GRID, SHOWCASE_YEAR_SPANS } from './yearGridShowcase.constants.js'

const toMockEvent = (id, start, end, isAllDay) => ({
  id,
  key: `${id}:${start.toISOString()}`,
  type: EVENT_TYPES.arrangement,
  title: id,
  start,
  end,
  isAllDay,
})

export const buildYearShowcaseEvents = () => {
  const singles = SHOWCASE_YEAR_DAY_COUNTS.flatMap(([dayKey, count]) =>
    Array.from({ length: count }, (_, index) => {
      const day = parseDayKey(dayKey)
      const start = new Date(day.getFullYear(), day.getMonth(), day.getDate(), SHOWCASE_YEAR_GRID.eventHour + index)

      return toMockEvent(`${dayKey}-${index}`, start, new Date(start.getTime() + SHOWCASE_YEAR_GRID.eventDurationMs), false)
    }),
  )
  const spans = SHOWCASE_YEAR_SPANS.map(({ from, to }) =>
    toMockEvent(`${from}-${to}`, parseDayKey(from), addDays(parseDayKey(to), 1), true),
  )

  return [...singles, ...spans]
}
