import { lastMomentOf } from '../dates/lastMomentOf.js'
import { dateFormatters } from './dateFormatters.js'

export const formatGroupTimeRange = (events) => {
  const start = new Date(Math.min(...events.map((event) => event.start.getTime())))
  const end = new Date(Math.max(...events.map((event) => lastMomentOf(event).getTime() + 1)))

  return end - start > 1 ? dateFormatters.time.formatRange(start, end) : dateFormatters.time.format(start)
}
