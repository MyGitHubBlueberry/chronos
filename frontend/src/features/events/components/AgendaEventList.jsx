import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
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
  onOpenEvent,
  onToggleDone,
  onPrepareToggle,
}) => {
  const categoriesById = new Map(categories.map((category) => [category.id, category]))
  const context = { calendar, categories, categoriesById, recurringIds, sessionUserId }

  return (
    <ul role="list" className={styles.list}>
      {events.map((event) => (
        <AgendaEventItem
          key={event.key}
          event={event}
          {...resolveEventDisplay(event, context)}
          isToggleLocked={isToggleLocked}
          errorKey={taskFailure?.eventKey === event.key ? taskFailure.errorKey : null}
          onOpen={onOpenEvent && ((target) => onOpenEvent([target.key], false))}
          onToggleDone={onToggleDone}
          onPrepareToggle={onPrepareToggle}
        />
      ))}
    </ul>
  )
}

export default AgendaEventList
