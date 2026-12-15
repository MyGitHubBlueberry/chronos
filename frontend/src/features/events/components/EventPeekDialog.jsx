import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import { formatGroupTimeRange } from '../format/formatGroupTimeRange.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import AgendaEventList from './AgendaEventList.jsx'
import EventCard from './EventCard.jsx'
import InlineError from './InlineError.jsx'
import styles from './EventPeekDialog.module.css'

const peekTitle = (t, { events, isGroup }) => {
  if (events.length === 0) return ''
  if (!isGroup) return events[0].title

  return t('timeline.moreLabel', { count: events.length, time: formatGroupTimeRange(events) })
}

const EventPeekDialog = ({
  open,
  events,
  isGroup,
  context,
  isToggleLocked,
  taskFailure,
  onClose,
  onToggleDone,
  onPrepareToggle,
}) => {
  const { t } = useTranslation('events')
  const [event] = events
  const errorKey = !isGroup && event && taskFailure?.eventKey === event.key ? taskFailure.errorKey : null

  return (
    <Dialog
      open={open}
      onClose={onClose}
      size={DIALOG_SIZES.sm}
      title={peekTitle(t, { events, isGroup })}
      closeLabel={t('peek.close')}
    >
      {isGroup && events.length > 0 && (
        <AgendaEventList
          events={events}
          {...context}
          isToggleLocked={isToggleLocked}
          taskFailure={taskFailure}
          onToggleDone={onToggleDone}
          onPrepareToggle={onPrepareToggle}
        />
      )}
      {!isGroup && event && (
        <div className={styles.content}>
          <EventCard
            event={event}
            {...resolveEventDisplay(event, context)}
            isToggleLocked={isToggleLocked}
            plain
            onToggleDone={onToggleDone}
            onPrepareToggle={onPrepareToggle}
          />
          {errorKey && <InlineError>{t('agenda.taskError', { reason: t(errorKey) })}</InlineError>}
        </div>
      )}
    </Dialog>
  )
}

export default EventPeekDialog
