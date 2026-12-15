import { MONTH_CHIP_KINDS } from '../monthView.constants.js'
import { addDays } from './addDays.js'
import { compareEventsInDay } from './compareEventsInDay.js'
import { isSameDay } from './isSameDay.js'
import { layoutAllDayLanes } from './layoutAllDayLanes.js'
import { overlapsDay } from './overlapsDay.js'

const coversDay = (lane, dayIndex) => lane.startIndex <= dayIndex && dayIndex <= lane.endIndex

const toDayItems = (lanes, timedEvents, dayIndex) => {
  const dayLanes = lanes.filter((lane) => coversDay(lane, dayIndex)).toSorted((a, b) => a.lane - b.lane)
  const timedStart = dayLanes.reduce((top, lane) => Math.max(top, lane.lane + 1), 0)

  return [
    ...dayLanes.map((lane) => ({ event: lane.event, lane, slot: lane.lane })),
    ...timedEvents.map((event, index) => ({ event, lane: null, slot: timedStart + index })),
  ]
}

const placeDayItems = (items, limit) => {
  const capacity = items.length <= limit ? limit : limit - 1
  const visible = items.slice(0, capacity)
  const kept = visible.filter((item) => item.lane && item.slot < capacity)
  const takenSlots = new Set(kept.map((item) => item.slot))
  const freeSlots = Array.from({ length: capacity }, (_, slot) => slot).filter((slot) => !takenSlots.has(slot))
  const moved = visible.filter((item) => !kept.includes(item))

  return [
    ...kept.map((item) => ({ ...item, displaySlot: item.slot })),
    ...moved.map((item, index) => ({ ...item, displaySlot: freeSlots[index] })),
  ]
}

export const layoutMonthWeek = (events, days, limit) => {
  const lanes = layoutAllDayLanes(events, days)
  const laneKeys = new Set(lanes.map((lane) => lane.key))
  const timedEvents = events.filter((event) => !laneKeys.has(event.key))
  const dayItems = days.map((day, dayIndex) =>
    toDayItems(
      lanes,
      timedEvents.filter((event) => overlapsDay(event, day)).toSorted(compareEventsInDay),
      dayIndex,
    ),
  )
  const placedItems = dayItems.map((items) => placeDayItems(items, limit))

  const slotOf = (lane, dayIndex) =>
    placedItems[dayIndex]?.find((item) => item.lane?.key === lane.key)?.displaySlot ?? null

  const isJoined = (lane, fromIndex, toIndex) => {
    const slot = slotOf(lane, fromIndex)

    return slot !== null && slot === slotOf(lane, toIndex)
  }

  const runLength = (lane, dayIndex) => {
    const following = Array.from({ length: lane.endIndex - dayIndex }, (_, offset) => dayIndex + offset + 1)
    const breakAt = following.findIndex((index) => !isJoined(lane, index - 1, index))

    return (breakAt === -1 ? following.length : breakAt) + 1
  }

  const toPiece = (item, day, dayIndex) => {
    if (!item.lane) {
      return {
        key: item.event.key,
        event: item.event,
        kind: MONTH_CHIP_KINDS.timed,
        startsOnDay: isSameDay(item.event.start, day),
      }
    }

    const joinsStart = dayIndex > item.lane.startIndex && isJoined(item.lane, dayIndex - 1, dayIndex)

    return {
      key: item.event.key,
      event: item.event,
      kind: MONTH_CHIP_KINDS.bar,
      joinsStart,
      continuesBefore: overlapsDay(item.event, addDays(day, -1)),
      continuesAfter: overlapsDay(item.event, addDays(day, 1)),
      showsLabel: !joinsStart,
      span: runLength(item.lane, dayIndex),
    }
  }

  return days.map((day, dayIndex) => {
    const placed = placedItems[dayIndex]
    const slotCount = placed.reduce((count, item) => Math.max(count, item.displaySlot + 1), 0)

    return {
      day,
      events: dayItems[dayIndex].map((item) => item.event),
      slots: Array.from({ length: slotCount }, (_, slot) => {
        const item = placed.find((candidate) => candidate.displaySlot === slot)

        return item ? toPiece(item, day, dayIndex) : null
      }),
      hiddenCount: dayItems[dayIndex].length - placed.length,
    }
  })
}
