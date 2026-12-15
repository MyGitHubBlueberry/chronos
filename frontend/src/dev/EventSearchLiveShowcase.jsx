import { useQuery } from '@tanstack/react-query'
import EventSearch from '../features/events/components/EventSearch.jsx'
import { calendarDetailQueryOptions } from '../features/events/queries/calendarDetailQueryOptions.js'
import { categoriesQueryOptions } from '../features/events/queries/categoriesQueryOptions.js'
import { getSessionUser } from '../shared/api/index.js'
import { EVENT_SEARCH_SHOWCASE_FRAME_STYLE, EVENT_SEARCH_SHOWCASE_TITLE_STYLE } from './eventSearchShowcase.constants.js'

const EventSearchLiveShowcase = ({ calendarId, onOpenEvent }) => {
  const { data: calendar } = useQuery(calendarDetailQueryOptions(calendarId))
  const { data: categories } = useQuery(categoriesQueryOptions(calendarId))

  if (!calendar || !categories) return null

  const displayContext = {
    calendar,
    categories,
    categoriesById: new Map(categories.map((category) => [category.id, category])),
    recurringIds: new Set(),
    sessionUserId: getSessionUser()?._id,
  }

  return (
    <div style={EVENT_SEARCH_SHOWCASE_FRAME_STYLE}>
      <h3 style={EVENT_SEARCH_SHOWCASE_TITLE_STYLE}>
        <bdi>{calendar.title}</bdi>
      </h3>
      <EventSearch key={calendarId} displayContext={displayContext} onOpenEvent={onOpenEvent} />
    </div>
  )
}

export default EventSearchLiveShowcase
