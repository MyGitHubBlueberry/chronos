import { isUpcomingEvent } from './isUpcomingEvent.js'

const isNearer = (candidate, current, now) => {
  const candidateUpcoming = isUpcomingEvent(candidate, now)
  const currentUpcoming = isUpcomingEvent(current, now)

  if (candidateUpcoming !== currentUpcoming) return candidateUpcoming

  return candidateUpcoming ? candidate.start < current.start : candidate.start > current.start
}

export const pickNearestOccurrences = (events, now) =>
  [
    ...events
      .reduce((nearest, event) => {
        const seriesKey = event.seriesId ?? event.key
        const current = nearest.get(seriesKey)

        return current && !isNearer(event, current, now) ? nearest : nearest.set(seriesKey, event)
      }, new Map())
      .values(),
  ]
