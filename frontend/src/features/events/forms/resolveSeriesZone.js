import { UTC_TIME_ZONE } from './repeat.constants.js'

export const resolveSeriesZone = (isAllDay, calendarTimeZone) => (isAllDay ? UTC_TIME_ZONE : calendarTimeZone || UTC_TIME_ZONE)
