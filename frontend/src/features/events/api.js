import { apiRequest } from '../../shared/api/index.js'
import { EVENTS_API_PATHS, EVENTS_PAGE_LIMIT, EVENTS_QUERY_PARAMS, TASK_DONE_FIELD } from './eventsApi.constants.js'
import { fetchAllPages } from './fetchAllPages.js'
import { toIsoParam } from './toIsoParam.js'
import { toQueryString } from './toQueryString.js'

const toOccurrenceQuery = ({ scope, occurrenceStart } = {}) =>
  toQueryString({
    [EVENTS_QUERY_PARAMS.scope]: scope,
    [EVENTS_QUERY_PARAMS.occurrenceStart]: toIsoParam(occurrenceStart),
  })

export const getCalendar = (calendarId) => apiRequest(EVENTS_API_PATHS.calendar(calendarId))

export const getCalendarPreferences = (calendarId) => apiRequest(EVENTS_API_PATHS.preferences(calendarId))

export const listEvents = (calendarId, { from, to, category, type } = {}) =>
  fetchAllPages((page) =>
    apiRequest(
      `${EVENTS_API_PATHS.events(calendarId)}${toQueryString({
        [EVENTS_QUERY_PARAMS.from]: toIsoParam(from),
        [EVENTS_QUERY_PARAMS.to]: toIsoParam(to),
        [EVENTS_QUERY_PARAMS.category]: category,
        [EVENTS_QUERY_PARAMS.type]: type,
        [EVENTS_QUERY_PARAMS.page]: page,
        [EVENTS_QUERY_PARAMS.limit]: EVENTS_PAGE_LIMIT,
      })}`,
    ),
  )

export const getEvent = (calendarId, eventId, { occurrenceStart } = {}) =>
  apiRequest(`${EVENTS_API_PATHS.event(calendarId, eventId)}${toOccurrenceQuery({ occurrenceStart })}`)

export const createEvent = (calendarId, body) => apiRequest(EVENTS_API_PATHS.events(calendarId), { method: 'POST', body })

export const updateEvent = (calendarId, eventId, body, occurrence) =>
  apiRequest(`${EVENTS_API_PATHS.event(calendarId, eventId)}${toOccurrenceQuery(occurrence)}`, { method: 'PATCH', body })

export const deleteEvent = (calendarId, eventId, occurrence) =>
  apiRequest(`${EVENTS_API_PATHS.event(calendarId, eventId)}${toOccurrenceQuery(occurrence)}`, { method: 'DELETE' })

export const setTaskDone = (calendarId, eventId, isDone, occurrence) =>
  apiRequest(`${EVENTS_API_PATHS.event(calendarId, eventId)}${toOccurrenceQuery(occurrence)}`, {
    method: 'PATCH',
    body: { [TASK_DONE_FIELD]: isDone },
  })

export const listCategories = (calendarId) =>
  fetchAllPages((page) =>
    apiRequest(
      `${EVENTS_API_PATHS.categories(calendarId)}${toQueryString({
        [EVENTS_QUERY_PARAMS.page]: page,
        [EVENTS_QUERY_PARAMS.limit]: EVENTS_PAGE_LIMIT,
      })}`,
    ),
  )

export const createCategory = (calendarId, { title, color }) =>
  apiRequest(EVENTS_API_PATHS.categories(calendarId), { method: 'POST', body: { title, color } })

export const updateCategory = (calendarId, categoryId, patch) =>
  apiRequest(EVENTS_API_PATHS.category(calendarId, categoryId), { method: 'PATCH', body: patch })

export const deleteCategory = (calendarId, categoryId) =>
  apiRequest(EVENTS_API_PATHS.category(calendarId, categoryId), { method: 'DELETE' })
