import { useState } from 'react'
import { useEventSearch } from '../hooks/useEventSearch.js'
import EventSearchView from './EventSearchView.jsx'

const EventSearch = ({ displayContext, onOpenEvent, className, expanded }) => {
  const [query, setQuery] = useState('')
  const [isOpen, setIsOpen] = useState(false)
  const search = useEventSearch(displayContext.calendar.id, query, { enabled: isOpen })

  return (
    <EventSearchView
      query={query}
      search={search}
      displayContext={displayContext}
      isOpen={isOpen}
      className={className}
      expanded={expanded}
      onOpenChange={setIsOpen}
      onQueryChange={setQuery}
      onOpenEvent={onOpenEvent}
    />
  )
}

export default EventSearch
