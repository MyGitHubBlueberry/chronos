import { EMPTY_CALENDAR_PERIOD } from './calendarView.constants.js'
import { DATE_UNITS } from './dates/dates.constants.js'
import { getWeekDays } from './dates/getWeekDays.js'
import { groupEventsByDay } from './dates/groupEventsByDay.js'
import { lastMomentOf } from './dates/lastMomentOf.js'
import { overlapsDay } from './dates/overlapsDay.js'
import { toDayKey } from './dates/toDayKey.js'

const overlapsMonthOf = (event, date) =>
  event.start < new Date(date.getFullYear(), date.getMonth() + 1, 1) &&
  lastMomentOf(event) >= new Date(date.getFullYear(), date.getMonth(), 1)

const resolveWeekPeriod = (unit, date, events) => {
  const days = getWeekDays(date)
  const weekEvents = events.filter((event) => days.some((day) => overlapsDay(event, day)))
  if (unit === DATE_UNITS.week) return { ...EMPTY_CALENDAR_PERIOD, days, weekEvents, visibleCount: weekEvents.length }

  const eventsByDay = groupEventsByDay(weekEvents, days)
  const dayEvents = eventsByDay[toDayKey(date)] ?? []

  return {
    days,
    weekEvents,
    eventDayKeys: new Set(Object.keys(eventsByDay).filter((dayKey) => eventsByDay[dayKey].length > 0)),
    dayEvents,
    visibleCount: dayEvents.length,
  }
}

export const resolveCalendarPeriod = (unit, date, events) => {
  if (unit === DATE_UNITS.day || unit === DATE_UNITS.week) return resolveWeekPeriod(unit, date, events)
  if (unit === DATE_UNITS.year) return { ...EMPTY_CALENDAR_PERIOD, visibleCount: events.length }

  return {
    ...EMPTY_CALENDAR_PERIOD,
    dayEvents: groupEventsByDay(events, [date])[toDayKey(date)] ?? [],
    visibleCount: events.filter((event) => overlapsMonthOf(event, date)).length,
  }
}
