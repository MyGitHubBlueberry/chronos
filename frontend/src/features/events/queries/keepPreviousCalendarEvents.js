import { RANGE_KEY_CALENDAR_INDEX } from './eventKeys.constants.js'

export const keepPreviousCalendarEvents = (calendarId) => (previousData, previousQuery) =>
  previousQuery?.queryKey[RANGE_KEY_CALENDAR_INDEX] === calendarId ? previousData : undefined
