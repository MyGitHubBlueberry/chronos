import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import EventCard from './EventCard.jsx'

const EventSearchResultItem = ({ event, displayContext, onSelect }) => {
  const { category, color, isRecurring, canEdit } = resolveEventDisplay(event, displayContext)

  return (
    <li>
      <EventCard
        event={event}
        category={category}
        color={color}
        isRecurring={isRecurring}
        canEdit={canEdit}
        showToggle={false}
        onOpen={onSelect}
      />
    </li>
  )
}

export default EventSearchResultItem
