import { redirect } from 'react-router'
import { awaitPrimaryThenSiblings, queryClient } from '../../../shared/query/index.js'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { canCreateEvents } from '../permissions/canCreateEvents.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../queries/categoriesQueryOptions.js'
import { toCalendarViewPath } from '../toCalendarViewPath.js'
import { parseNewEventParams } from './parseNewEventParams.js'

export const newEventLoader = async ({ params, request }) => {
  const calendarId = params[EVENTS_ROUTE_PARAMS.calendarId]
  const viewParams = parseNewEventParams(new URL(request.url).searchParams)
  const detail = queryClient.ensureQueryData({ ...calendarDetailQueryOptions(calendarId), revalidateIfStale: true })

  await awaitPrimaryThenSiblings(detail, [queryClient.ensureQueryData(categoriesQueryOptions(calendarId))])

  return canCreateEvents(await detail) ? null : redirect(toCalendarViewPath(calendarId, viewParams))
}
