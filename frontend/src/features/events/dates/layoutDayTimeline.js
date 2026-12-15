import { addDays } from './addDays.js'
import { DEFAULT_TIMELINE_EVENT_MINUTES, MINUTES_PER_DAY, MINUTES_PER_HOUR } from './dates.constants.js'
import { overlapsDay } from './overlapsDay.js'
import { startOfDay } from './startOfDay.js'

const wallMinutes = (date) => date.getHours() * MINUTES_PER_HOUR + date.getMinutes()

const toSegment = (event, dayStart, dayEnd) => {
  const top = event.start < dayStart ? 0 : wallMinutes(event.start)
  const hasEnd = event.end && event.end > event.start
  const rawBottom = !hasEnd ? top + DEFAULT_TIMELINE_EVENT_MINUTES : event.end >= dayEnd ? MINUTES_PER_DAY : wallMinutes(event.end)
  const bottom = Math.min(MINUTES_PER_DAY, Math.max(rawBottom, top + DEFAULT_TIMELINE_EVENT_MINUTES))

  return { key: event.key, event, top, bottom }
}

const compareSegments = (a, b) => a.top - b.top || b.bottom - a.bottom || a.key.localeCompare(b.key)

const assignColumns = (cluster) => {
  const columnBottoms = []

  const placed = cluster.map((segment) => {
    const free = columnBottoms.findIndex((bottom) => bottom <= segment.top)
    const column = free === -1 ? columnBottoms.length : free
    columnBottoms[column] = segment.bottom

    return { ...segment, column }
  })

  return placed.map(({ bottom, ...segment }) => ({ ...segment, height: bottom - segment.top, columns: columnBottoms.length }))
}

const clusterSegments = (segments) =>
  segments.reduce(
    (state, segment) => {
      const startsNewCluster = state.current.length > 0 && segment.top >= state.currentBottom

      return startsNewCluster
        ? { clusters: [...state.clusters, state.current], current: [segment], currentBottom: segment.bottom }
        : {
            clusters: state.clusters,
            current: [...state.current, segment],
            currentBottom: Math.max(state.currentBottom, segment.bottom),
          }
    },
    { clusters: [], current: [], currentBottom: 0 },
  )

export const layoutDayTimeline = (events, day) => {
  const dayStart = startOfDay(day)
  const dayEnd = addDays(dayStart, 1)

  const segments = events
    .filter((event) => !event.isAllDay && overlapsDay(event, day))
    .map((event) => toSegment(event, dayStart, dayEnd))
    .toSorted(compareSegments)

  const { clusters, current } = clusterSegments(segments)

  return [...clusters, current].filter((cluster) => cluster.length > 0).flatMap(assignColumns)
}
