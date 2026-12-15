import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import EventCard from './EventCard.jsx'
import styles from './AgendaEventItem.module.css'

const AgendaEventItem = ({ event, errorKey, onToggleDone, onPrepareToggle, ...cardProps }) => {
  const { t } = useTranslation('events')

  return (
    <li className={styles.item}>
      <EventCard event={event} onToggleDone={onToggleDone} onPrepareToggle={onPrepareToggle} {...cardProps} />
      {errorKey && (
        <p role="alert" className={styles.error}>
          {t('agenda.taskError', { reason: t(errorKey) })}
        </p>
      )}
    </li>
  )
}

export default AgendaEventItem
