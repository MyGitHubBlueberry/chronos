import { CALENDAR_NOTICE_KEYS } from '../calendar/calendar.constants.js'

export const toDeclineNotice = ({ isEventInvite, eventTitle, calendarTitle }) => {
  if (isEventInvite) {
    return eventTitle
      ? { messageKey: CALENDAR_NOTICE_KEYS.declinedEvent, values: { event: eventTitle } }
      : { messageKey: CALENDAR_NOTICE_KEYS.declinedUntitled }
  }

  return calendarTitle
    ? { messageKey: CALENDAR_NOTICE_KEYS.declined, values: { title: calendarTitle } }
    : { messageKey: CALENDAR_NOTICE_KEYS.declinedUntitled }
}
