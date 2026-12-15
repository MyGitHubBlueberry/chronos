import { QUERY_ERROR_STATUS } from '../../shared/query/queryClient.constants.js'
import { calendarDetailQueryOptions } from './queries/calendarDetailQueryOptions.js'

export const isCalendarMissing = (queryClient, calendarId, error, missingStatuses) => {
  const detailState = queryClient.getQueryState(calendarDetailQueryOptions(calendarId).queryKey)
  const status = detailState?.status === QUERY_ERROR_STATUS ? detailState.error?.status : error?.status

  return missingStatuses.includes(status)
}
