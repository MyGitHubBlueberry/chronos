import { queryOptions } from '@tanstack/react-query'
import { getSessionUser } from '../../../shared/api/index.js'
import { getCalendarPreferences, listCalendars } from '../api.js'
import { calendarKeys } from './calendarKeys.constants.js'
import { SETTLED_FULFILLED } from './calendarPreferences.constants.js'
import { toCalendarViewModel } from './toCalendarViewModel.js'

const toPreferences = (result) => (result.status === SETTLED_FULFILLED ? result.value : undefined)

const fetchCalendarViewModels = async () => {
  const calendars = await listCalendars()
  const results = await Promise.allSettled(calendars.map((calendar) => getCalendarPreferences(calendar._id)))
  const sessionUserId = getSessionUser()?._id

  return calendars.map((calendar, index) => toCalendarViewModel(calendar, toPreferences(results[index]), sessionUserId))
}

export const calendarsQueryOptions = () =>
  queryOptions({
    queryKey: calendarKeys.list,
    queryFn: fetchCalendarViewModels,
  })
