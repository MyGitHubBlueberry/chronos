import { apiRequest } from '../../shared/api/index.js'
import { CALENDAR_API_PATHS, CALENDAR_PAGE_LIMIT, FIRST_PAGE } from './calendarApi.constants.js'

const fetchCalendarsPage = (page) => {
  const params = new URLSearchParams({ limit: CALENDAR_PAGE_LIMIT, page })

  return apiRequest(`${CALENDAR_API_PATHS.list}?${params}`)
}

export const listCalendars = async () => {
  const first = await fetchCalendarsPage(FIRST_PAGE)
  const remainingPages = Array.from({ length: Math.max(first.total_pages - FIRST_PAGE, 0) }, (_, index) => FIRST_PAGE + 1 + index)
  const rest = await Promise.all(remainingPages.map(fetchCalendarsPage))

  return [first, ...rest].flatMap((envelope) => envelope.data)
}

export const getCalendarPreferences = (id) => apiRequest(CALENDAR_API_PATHS.preferences(id))

export const updateCalendarPreferences = (id, patch) =>
  apiRequest(CALENDAR_API_PATHS.preferences(id), { method: 'PATCH', body: patch })

export const createCalendar = ({ title, description, color }) =>
  apiRequest(CALENDAR_API_PATHS.create, { method: 'POST', body: { title, description, color } })
