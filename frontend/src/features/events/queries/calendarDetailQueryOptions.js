import { queryOptions } from '@tanstack/react-query'
import { getSessionUser } from '../../../shared/api/index.js'
import { getCalendar, getCalendarPreferences } from '../api.js'
import { toCalendarDetailViewModel } from '../viewModels/toCalendarDetailViewModel.js'
import { eventKeys } from './eventKeys.constants.js'

const fetchCalendarDetail = async (calendarId) => {
  const [calendar, preferences] = await Promise.all([getCalendar(calendarId), getCalendarPreferences(calendarId)])

  return toCalendarDetailViewModel(calendar, preferences, getSessionUser()?._id)
}

export const calendarDetailQueryOptions = (calendarId) =>
  queryOptions({
    queryKey: eventKeys.calendar(calendarId),
    queryFn: () => fetchCalendarDetail(calendarId),
  })
