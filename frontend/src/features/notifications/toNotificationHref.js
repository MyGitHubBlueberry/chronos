import { generatePath } from 'react-router'
import { ROUTES } from '../../app/routes.constants.js'
import { NOTIFICATION_CALENDAR_LINKS_ENABLED, NOTIFICATION_TYPES_WITHOUT_CALENDAR_LINK } from './notifications.constants.js'

export const toNotificationHref = ({ type, calendarId }) =>
  NOTIFICATION_CALENDAR_LINKS_ENABLED && calendarId && !NOTIFICATION_TYPES_WITHOUT_CALENDAR_LINK.includes(type)
    ? generatePath(ROUTES.calendar, { calendarId })
    : null
