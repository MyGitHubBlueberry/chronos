import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import EventCard from './EventCard.jsx'
import InlineError from './InlineError.jsx'
import styles from './AgendaEventItem.module.css'

const AgendaEventItem = ({ event, errorKey, onOpen, onToggleDone, onPrepareToggle, ...cardProps }) => {
  const { t } = useTranslation('events')

  return (
    <li className={styles.item}>
      <EventCard
        event={event}
        onOpen={onOpen}
        onToggleDone={onToggleDone}
        onPrepareToggle={onPrepareToggle}
        {...cardProps}
      />
      {errorKey && <InlineError>{t('agenda.taskError', { reason: t(errorKey) })}</InlineError>}
    </li>
  )
}

export default AgendaEventItem
