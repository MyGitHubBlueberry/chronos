import { queryOptions } from '@tanstack/react-query'
import { getSessionUser } from '../../../shared/api/index.js'
import { pollWhenIdle } from '../../../shared/query/pollWhenIdle.js'
import { queryClient } from '../../../shared/query/queryClient.js'
import { getCalendarPreferences, listCalendars } from '../api.js'
import { CALENDARS_POLL_INTERVAL_MS, calendarKeys } from './calendarKeys.constants.js'
import { SETTLED_FULFILLED } from './calendarPreferences.constants.js'
import { toCachedPreferences } from './toCachedPreferences.js'
import { toCalendarViewModel } from './toCalendarViewModel.js'

const toPreferences = (result, cachedViewModel) =>
  result.status === SETTLED_FULFILLED ? result.value : toCachedPreferences(cachedViewModel)

const fetchCalendarViewModels = async () => {
  const calendars = await listCalendars()
  const results = await Promise.allSettled(calendars.map((calendar) => getCalendarPreferences(calendar._id)))
  const sessionUserId = getSessionUser()?._id
  const cachedById = new Map((queryClient.getQueryData(calendarKeys.list) ?? []).map((viewModel) => [viewModel.id, viewModel]))

  return calendars.map((calendar, index) =>
    toCalendarViewModel(calendar, toPreferences(results[index], cachedById.get(calendar._id)), sessionUserId),
  )
}

export const calendarsQueryOptions = () =>
  queryOptions({
    queryKey: calendarKeys.list,
    queryFn: fetchCalendarViewModels,
    refetchInterval: pollWhenIdle(CALENDARS_POLL_INTERVAL_MS),
    refetchIntervalInBackground: false,
  })
