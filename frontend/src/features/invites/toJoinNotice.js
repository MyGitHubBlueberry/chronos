import { CALENDAR_NOTICE_KEYS } from '../calendar/calendar.constants.js'

const toEventNotice = ({ eventTitle, calendarTitle }) => {
  if (eventTitle && calendarTitle) {
    return { messageKey: CALENDAR_NOTICE_KEYS.attending, values: { event: eventTitle, calendar: calendarTitle } }
  }

  return eventTitle
    ? { messageKey: CALENDAR_NOTICE_KEYS.attendingEvent, values: { event: eventTitle } }
    : { messageKey: CALENDAR_NOTICE_KEYS.attendingUntitled }
}

export const toJoinNotice = (preview) => {
  if (preview.isEventInvite) return toEventNotice(preview)

  return preview.calendarTitle
    ? { messageKey: CALENDAR_NOTICE_KEYS.joined, values: { title: preview.calendarTitle } }
    : { messageKey: CALENDAR_NOTICE_KEYS.joinedUntitled }
}
