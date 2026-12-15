import { useSuspenseQuery } from '@tanstack/react-query'
import { Navigate, useParams, useSearchParams } from 'react-router'
import NewEventView from '../components/NewEventView.jsx'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { parseNewEventParams } from '../loaders/parseNewEventParams.js'
import { canCreateEvents } from '../permissions/canCreateEvents.js'
import { calendarDetailQueryOptions } from '../queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../queries/categoriesQueryOptions.js'
import { toCalendarViewPath } from '../toCalendarViewPath.js'

const NewEventPage = () => {
  const calendarId = useParams()[EVENTS_ROUTE_PARAMS.calendarId]
  const [searchParams] = useSearchParams()
  const { data: calendar } = useSuspenseQuery(calendarDetailQueryOptions(calendarId))
  const { data: categories } = useSuspenseQuery(categoriesQueryOptions(calendarId))

  if (!canCreateEvents(calendar)) {
    return <Navigate to={toCalendarViewPath(calendarId, parseNewEventParams(searchParams))} replace />
  }

  return (
    <NewEventView
      key={`${calendarId}?${searchParams}`}
      calendar={calendar}
      categories={categories}
      searchParams={searchParams}
    />
  )
}

export default NewEventPage
