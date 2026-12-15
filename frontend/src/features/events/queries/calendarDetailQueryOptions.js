import { queryOptions } from '@tanstack/react-query'
import { pollWhenIdle } from '../../../shared/query/pollWhenIdle.js'
import { QUERY_POLL_INTERVAL_MS } from '../../../shared/query/queryClient.constants.js'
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
    refetchInterval: pollWhenIdle(QUERY_POLL_INTERVAL_MS),
    refetchIntervalInBackground: false,
  })
