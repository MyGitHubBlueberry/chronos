import {
  MINUTES_PER_HOUR,
  TIMELINE_DEFAULT_SCROLL_MINUTES,
  TIMELINE_EVENT_CONTEXT_MINUTES,
  TIMELINE_NOW_CONTEXT_MINUTES,
} from './dates.constants.js'
import { minutesIntoDay } from './minutesIntoDay.js'

const floorToHour = (minutes) => Math.max(0, Math.floor(minutes / MINUTES_PER_HOUR) * MINUTES_PER_HOUR)

export const initialTimelineMinutes = ({ isToday, now, segments }) => {
  if (isToday) return floorToHour(minutesIntoDay(now) - TIMELINE_NOW_CONTEXT_MINUTES)
  if (segments.length > 0) {
    return floorToHour(Math.min(...segments.map((segment) => segment.top)) - TIMELINE_EVENT_CONTEXT_MINUTES)
  }

  return TIMELINE_DEFAULT_SCROLL_MINUTES
}
