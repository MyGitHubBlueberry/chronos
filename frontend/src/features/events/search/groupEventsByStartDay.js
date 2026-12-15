import { compareEventsInDay } from '../dates/compareEventsInDay.js'
import { startOfDay } from '../dates/startOfDay.js'
import { toDayKey } from '../dates/toDayKey.js'

const groupDayFor = (event, floorDay) => {
  const startDay = startOfDay(event.start)

  return floorDay && startDay < floorDay ? floorDay : startDay
}

export const groupEventsByStartDay = (events, floorDay = null) =>
  [
    ...events
      .reduce((groups, event) => {
        const day = groupDayFor(event, floorDay)
        const dayKey = toDayKey(day)
        const group = groups.get(dayKey) ?? { dayKey, day, events: [] }

        group.events.push(event)

        return groups.set(dayKey, group)
      }, new Map())
      .values(),
  ].map((group) => ({ ...group, events: group.events.toSorted(compareEventsInDay) }))
