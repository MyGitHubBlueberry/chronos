import { lastMomentOf } from '../dates/lastMomentOf.js'
import { startOfDay } from '../dates/startOfDay.js'

export const isUpcomingEvent = (event, now) => lastMomentOf(event) >= startOfDay(new Date(now))
