import { EVENT_FALLBACK_COLOR } from '../calendarView.constants.js'
import { canEditEvent } from '../permissions/canEditEvent.js'
import { resolveEventColor } from '../viewModels/resolveEventColor.js'
import AgendaEventItem from './AgendaEventItem.jsx'
import styles from './AgendaEventList.module.css'

const AgendaEventList = ({
  events,
  calendar,
  categories,
  sessionUserId,
  recurringIds,
  isToggleLocked,
  taskFailure,
  onToggleDone,
  onPrepareToggle,
}) => {
  const categoriesById = new Map(categories.map((category) => [category.id, category]))

  return (
    <ul role="list" className={styles.list}>
      {events.map((event) => (
        <AgendaEventItem
          key={event.key}
          event={event}
          category={categoriesById.get(event.categoryId) ?? null}
          color={resolveEventColor(event, { categories, calendarColor: calendar.displayColor }) ?? EVENT_FALLBACK_COLOR}
          isRecurring={event.isRecurring || recurringIds.has(event.id)}
          canEdit={canEditEvent(calendar, event, sessionUserId)}
          isToggleLocked={isToggleLocked}
          errorKey={taskFailure?.eventKey === event.key ? taskFailure.errorKey : null}
          onToggleDone={onToggleDone}
          onPrepareToggle={onPrepareToggle}
        />
      ))}
    </ul>
  )
}

export default AgendaEventList
