import { useState } from 'react'
import { useSearchParams } from 'react-router'
import EventSearchView from '../features/events/components/EventSearchView.jsx'
import { toDayKey } from '../features/events/dates/toDayKey.js'
import { searchEvents } from '../features/events/search/searchEvents.js'
import { searchWindowFor } from '../features/events/search/searchWindowFor.js'
import { toSearchStatus } from '../features/events/search/toSearchStatus.js'
import { toSearchTokens } from '../features/events/search/toSearchTokens.js'
import SegmentedControl from '../shared/ui/SegmentedControl/SegmentedControl.jsx'
import { interpolate } from '../shared/i18n/interpolate.js'
import showcaseMessages from '../locales/en/uiShowcase.json'
import { buildShowcaseSearchEvents } from './buildShowcaseSearchEvents.js'
import { SHOWCASE_SECTION_STYLE } from './dev.constants.js'
import EventSearchLiveShowcase from './EventSearchLiveShowcase.jsx'
import {
  EVENT_SEARCH_SHOWCASE_CALENDAR,
  EVENT_SEARCH_SHOWCASE_CATEGORIES,
  EVENT_SEARCH_SHOWCASE_ERROR_KEY,
  EVENT_SEARCH_SHOWCASE_FRAME_STYLE,
  EVENT_SEARCH_SHOWCASE_NOTE_STYLE,
  EVENT_SEARCH_SHOWCASE_PARAM,
  EVENT_SEARCH_SHOWCASE_STATES,
  EVENT_SEARCH_SHOWCASE_TITLE_STYLE,
} from './eventSearchShowcase.constants.js'

const { eventSearch } = showcaseMessages

const categories = EVENT_SEARCH_SHOWCASE_CATEGORIES.map((category) => ({
  ...category,
  title: eventSearch.categories[category.id],
}))

const displayContext = {
  calendar: EVENT_SEARCH_SHOWCASE_CALENDAR,
  categories,
  categoriesById: new Map(categories.map((category) => [category.id, category])),
  recurringIds: new Set(),
  sessionUserId: null,
}

const stateOptions = Object.values(EVENT_SEARCH_SHOWCASE_STATES).map((value) => ({
  value,
  label: eventSearch.states[value],
}))

const mockSearch = ({ now, query, state }) => {
  const result = searchEvents(buildShowcaseSearchEvents(now, eventSearch.events), query, now)
  const isError = state === EVENT_SEARCH_SHOWCASE_STATES.error
  const hasData = state === EVENT_SEARCH_SHOWCASE_STATES.data

  return {
    status: toSearchStatus({ hasQuery: toSearchTokens(query).length > 0, hasData, isError, result }),
    result,
    query,
    searchWindow: searchWindowFor(now),
    todayKey: toDayKey(new Date(now)),
    errorKey: isError ? EVENT_SEARCH_SHOWCASE_ERROR_KEY : null,
    isSettling: false,
    isRefreshing: false,
    onRetry: () => undefined,
  }
}

const EventSearchShowcase = () => {
  const [searchParams] = useSearchParams()
  const liveCalendarId = searchParams.get(EVENT_SEARCH_SHOWCASE_PARAM)
  const [now] = useState(() => Date.now())
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const [state, setState] = useState(EVENT_SEARCH_SHOWCASE_STATES.data)
  const [opened, setOpened] = useState(null)

  return (
    <section style={SHOWCASE_SECTION_STYLE}>
      <h2>{eventSearch.heading}</h2>
      <p style={EVENT_SEARCH_SHOWCASE_NOTE_STYLE}>{eventSearch.mockHint}</p>
      <SegmentedControl legend={eventSearch.stateLegend} options={stateOptions} value={state} onChange={setState} />
      <div style={EVENT_SEARCH_SHOWCASE_FRAME_STYLE}>
        <h3 style={EVENT_SEARCH_SHOWCASE_TITLE_STYLE}>{eventSearch.calendarTitle}</h3>
        <EventSearchView
          query={query}
          search={mockSearch({ now, query, state })}
          displayContext={displayContext}
          isOpen={isOpen}
          onOpenChange={setIsOpen}
          onQueryChange={setQuery}
          onOpenEvent={setOpened}
        />
      </div>
      {opened && <p style={EVENT_SEARCH_SHOWCASE_NOTE_STYLE}>{interpolate(eventSearch.opened, { title: opened.title })}</p>}
      <h3>{eventSearch.liveHeading}</h3>
      {liveCalendarId ? (
        <EventSearchLiveShowcase calendarId={liveCalendarId} onOpenEvent={setOpened} />
      ) : (
        <p style={EVENT_SEARCH_SHOWCASE_NOTE_STYLE}>{eventSearch.liveHint}</p>
      )}
    </section>
  )
}

export default EventSearchShowcase
