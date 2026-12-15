import { hasTimeRange } from './hasTimeRange.js'

export const lastMomentOf = (event) => (hasTimeRange(event) ? new Date(event.end.getTime() - 1) : event.start)
