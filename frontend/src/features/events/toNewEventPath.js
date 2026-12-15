import { generatePath } from 'react-router'
import { ROUTES } from '../../app/routes.constants.js'
import { DEFAULT_CALENDAR_VIEW_MODE } from './calendarView.constants.js'
import { toDayKey } from './dates/toDayKey.js'
import { EVENTS_ROUTE_PARAMS } from './events.constants.js'
import { NEW_EVENT_PARAMS } from './newEvent.constants.js'
import { toQueryString } from './toQueryString.js'

export const toNewEventPath = (calendarId, { date, time, type, category, view } = {}) =>
  `${generatePath(ROUTES.newEvent, { [EVENTS_ROUTE_PARAMS.calendarId]: calendarId })}${toQueryString({
    [NEW_EVENT_PARAMS.date]: date && toDayKey(date),
    [NEW_EVENT_PARAMS.time]: time,
    [NEW_EVENT_PARAMS.type]: type,
    [NEW_EVENT_PARAMS.category]: category,
    [NEW_EVENT_PARAMS.view]: view === DEFAULT_CALENDAR_VIEW_MODE ? null : view,
  })}`
