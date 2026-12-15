import { compareEventsInDay } from './compareEventsInDay.js'
import { isAllDayLaneEvent } from './isAllDayLaneEvent.js'
import { overlapsDay } from './overlapsDay.js'

const toSpan = (event, days) => {
  const covered = days.flatMap((day, index) => (overlapsDay(event, day) ? [index] : []))

  return covered.length > 0 ? { key: event.key, event, startIndex: covered[0], endIndex: covered.at(-1) } : null
}

const compareSpans = (a, b) => a.startIndex - b.startIndex || b.endIndex - a.endIndex || compareEventsInDay(a.event, b.event)

export const layoutAllDayLanes = (events, days) => {
  const laneEnds = []

  return events
    .filter((event) => isAllDayLaneEvent(event, days))
    .map((event) => toSpan(event, days))
    .filter(Boolean)
    .toSorted(compareSpans)
    .map((span) => {
      const free = laneEnds.findIndex((end) => end < span.startIndex)
      const lane = free === -1 ? laneEnds.length : free
      laneEnds[lane] = span.endIndex

      return { ...span, lane }
    })
}
