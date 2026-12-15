import { compareEventsInDay } from './compareEventsInDay.js'
import { daysCoveredBy } from './daysCoveredBy.js'
import { overlapsDay } from './overlapsDay.js'
import { toDayKey } from './toDayKey.js'

const addToGroup = (groups, dayKey, event) => {
  groups[dayKey] ??= []
  groups[dayKey].push(event)
}

export const groupEventsByDay = (events, days) => {
  const groups = Object.fromEntries((days ?? []).map((day) => [toDayKey(day), []]))

  events.forEach((event) => {
    const coveredDays = days ? days.filter((day) => overlapsDay(event, day)) : daysCoveredBy(event)
    coveredDays.forEach((day) => addToGroup(groups, toDayKey(day), event))
  })

  return Object.fromEntries(
    Object.entries(groups)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([dayKey, dayEvents]) => [dayKey, dayEvents.toSorted(compareEventsInDay)]),
  )
}
