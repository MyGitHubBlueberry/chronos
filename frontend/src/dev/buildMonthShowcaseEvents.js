import { addDays } from '../features/events/dates/addDays.js'
import { combineDayAndTime } from '../features/events/dates/combineDayAndTime.js'
import { parseDayKey } from '../features/events/dates/parseDayKey.js'
import { EVENT_TYPES } from '../features/events/events.constants.js'
import {
  SHOWCASE_MONTH_ALL_DAY,
  SHOWCASE_MONTH_GRID,
  SHOWCASE_MONTH_RECURRING,
  SHOWCASE_MONTH_TIMED,
} from './monthGridShowcase.constants.js'

const toMockEvent = ({ id, type = EVENT_TYPES.arrangement, start, end = null, isAllDay = false, ...rest }, titles) => ({
  id,
  key: `${id}:${start.toISOString()}`,
  calendarId: SHOWCASE_MONTH_GRID.calendarId,
  type,
  title: titles[id],
  description: '',
  start,
  end,
  isAllDay,
  isDone: false,
  categoryId: null,
  color: null,
  authorId: SHOWCASE_MONTH_GRID.sessionUserId,
  isRecurring: false,
  isHolidayEvent: false,
  ...rest,
})

export const buildMonthShowcaseEvents = (titles) => {
  const allDay = SHOWCASE_MONTH_ALL_DAY.map(({ from, to, ...rest }) =>
    toMockEvent({ ...rest, start: parseDayKey(from), end: addDays(parseDayKey(to), 1), isAllDay: true }, titles),
  )
  const timed = SHOWCASE_MONTH_TIMED.map(({ from, to, ...rest }) =>
    toMockEvent({ ...rest, start: combineDayAndTime(...from), end: to ? combineDayAndTime(...to) : null }, titles),
  )
  const recurring = SHOWCASE_MONTH_RECURRING.dayKeys.map((dayKey) => {
    const start = combineDayAndTime(dayKey, SHOWCASE_MONTH_RECURRING.time)

    return toMockEvent(
      {
        id: SHOWCASE_MONTH_RECURRING.id,
        categoryId: SHOWCASE_MONTH_RECURRING.categoryId,
        start,
        end: new Date(start.getTime() + SHOWCASE_MONTH_RECURRING.durationMs),
        isRecurring: true,
      },
      titles,
    )
  })

  return [...allDay, ...timed, ...recurring]
}
