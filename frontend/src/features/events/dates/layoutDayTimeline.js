import { addDays } from './addDays.js'
import { MINUTES_PER_DAY, TIMELINE_MIN_EVENT_MINUTES, TIMELINE_MORE_KEY_PREFIX } from './dates.constants.js'
import { hasTimeRange } from './hasTimeRange.js'
import { minutesIntoDay } from './minutesIntoDay.js'
import { overlapsDay } from './overlapsDay.js'
import { spansWholeDay } from './spansWholeDay.js'
import { startOfDay } from './startOfDay.js'

const toSegment = (event, dayStart, dayEnd) => {
  const start = event.start < dayStart ? 0 : minutesIntoDay(event.start)
  const end = !hasTimeRange(event) ? start : event.end >= dayEnd ? MINUTES_PER_DAY : minutesIntoDay(event.end)
  const top = Math.min(start, MINUTES_PER_DAY - TIMELINE_MIN_EVENT_MINUTES)
  const bottom = Math.min(MINUTES_PER_DAY, Math.max(end, top + TIMELINE_MIN_EVENT_MINUTES))

  return { key: event.key, event, top, bottom }
}

const compareSegments = (a, b) => a.top - b.top || b.bottom - a.bottom || a.key.localeCompare(b.key)

const clusterSegments = (segments) => {
  const { clusters, current } = segments.reduce(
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

  return [...clusters, current].filter((cluster) => cluster.length > 0)
}

const placeInColumns = (cluster) => {
  const columnBottoms = []

  const placed = cluster.map((segment) => {
    const free = columnBottoms.findIndex((bottom) => bottom <= segment.top)
    const column = free === -1 ? columnBottoms.length : free
    columnBottoms[column] = segment.bottom

    return { ...segment, column }
  })

  return { placed, columnCount: columnBottoms.length }
}

const toBlock = ({ bottom, ...segment }, columns) => ({ ...segment, height: bottom - segment.top, columns })

const toMoreBlock = (group, column, columns) => {
  const top = Math.min(...group.map((segment) => segment.top))
  const bottom = Math.max(...group.map((segment) => segment.bottom))

  return {
    key: `${TIMELINE_MORE_KEY_PREFIX}${group[0].key}`,
    events: group.map((segment) => segment.event),
    top,
    height: bottom - top,
    column,
    columns,
  }
}

const layoutCluster = (cluster, maxColumns) => {
  const { placed, columnCount } = placeInColumns(cluster)
  if (columnCount <= maxColumns) return placed.map((segment) => toBlock(segment, columnCount))

  const moreColumn = maxColumns - 1
  const visible = placed.filter((segment) => segment.column < moreColumn).map((segment) => toBlock(segment, maxColumns))
  const hidden = placed.filter((segment) => segment.column >= moreColumn).toSorted(compareSegments)
  const moreBlocks = clusterSegments(hidden).map((group) => toMoreBlock(group, moreColumn, maxColumns))

  return [...visible, ...moreBlocks].toSorted((a, b) => a.top - b.top || a.column - b.column)
}

export const isTimelineAllDay = (event, day) => event.isAllDay || spansWholeDay(event, day)

export const layoutDayTimeline = (events, day, { maxColumns = Infinity } = {}) => {
  const dayStart = startOfDay(day)
  const dayEnd = addDays(dayStart, 1)

  const segments = events
    .filter((event) => !isTimelineAllDay(event, day) && overlapsDay(event, day))
    .map((event) => toSegment(event, dayStart, dayEnd))
    .toSorted(compareSegments)

  return clusterSegments(segments).flatMap((cluster) => layoutCluster(cluster, maxColumns))
}
