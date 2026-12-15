import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import EventCard from './EventCard.jsx'
import InlineError from './InlineError.jsx'
import styles from './AgendaEventItem.module.css'

const AgendaEventItem = ({ event, errorKey, onToggleDone, onPrepareToggle, ...cardProps }) => {
  const { t } = useTranslation('events')

  return (
    <li className={styles.item}>
      <EventCard event={event} onToggleDone={onToggleDone} onPrepareToggle={onPrepareToggle} {...cardProps} />
      {errorKey && <InlineError>{t('agenda.taskError', { reason: t(errorKey) })}</InlineError>}
    </li>
  )
}

export default AgendaEventItem
