import { awaitPrimaryThenSiblings, queryClient } from '../../../shared/query/index.js'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../queries/categoriesQueryOptions.js'
import { eventsRangeQueryOptions } from '../queries/eventsRangeQueryOptions.js'
import { rangeForCalendarView } from '../rangeForCalendarView.js'
import { resolveActiveCategory } from '../resolveActiveCategory.js'
import { parseCalendarViewParams } from './parseCalendarViewParams.js'

const prefetchEvents = (calendarId, { date, view, category, type }) =>
  queryClient.prefetchQuery(eventsRangeQueryOptions(calendarId, { ...rangeForCalendarView(view, date), category, type }))

export const calendarViewLoader = async ({ params, request }) => {
  const calendarId = params[EVENTS_ROUTE_PARAMS.calendarId]
  const { date, view, category, type } = parseCalendarViewParams(new URL(request.url).searchParams)
  const categoriesPromise = queryClient.ensureQueryData(categoriesQueryOptions(calendarId))

  if (category) {
    categoriesPromise
      .then((categories) => prefetchEvents(calendarId, { date, view, category: resolveActiveCategory(categories, category), type }))
      .catch(() => undefined)
  } else {
    prefetchEvents(calendarId, { date, view, category: null, type })
  }

  await awaitPrimaryThenSiblings(
    queryClient.ensureQueryData({ ...calendarDetailQueryOptions(calendarId), revalidateIfStale: true }),
    [categoriesPromise],
  )

  return null
}
