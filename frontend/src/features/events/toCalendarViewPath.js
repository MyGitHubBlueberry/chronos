import { generatePath } from 'react-router'
import { ROUTES } from '../../app/routes.constants.js'
import { DEFAULT_CALENDAR_VIEW_MODE } from './calendarView.constants.js'
import { toDayKey } from './dates/toDayKey.js'
import { CALENDAR_VIEW_PARAMS, EVENTS_ROUTE_PARAMS } from './events.constants.js'
import { toQueryString } from './toQueryString.js'

export const toCalendarViewPath = (calendarId, { date, view, category, type } = {}) =>
  `${generatePath(ROUTES.calendar, { [EVENTS_ROUTE_PARAMS.calendarId]: calendarId })}${toQueryString({
    [CALENDAR_VIEW_PARAMS.date]: date && toDayKey(date),
    [CALENDAR_VIEW_PARAMS.view]: view === DEFAULT_CALENDAR_VIEW_MODE ? null : view,
    [CALENDAR_VIEW_PARAMS.category]: category,
    [CALENDAR_VIEW_PARAMS.type]: type,
  })}`
