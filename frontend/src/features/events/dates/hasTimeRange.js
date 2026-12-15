import { EVENT_TYPES } from '../events.constants.js'

export const hasTimeRange = (event) => event.type === EVENT_TYPES.arrangement && Boolean(event.end) && event.end > event.start
