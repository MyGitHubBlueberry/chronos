import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import styles from './ReminderRow.module.css'

const ReminderRow = ({ reminder, isRemoving, isHostRecurring, onRemove }) => {
  const { t } = useTranslation('events')
  const unitLabel = t(`reminders.unit.${reminder.offsetUnit}`, { count: reminder.offset })
  const text = t('reminders.before', { count: reminder.offset, unit: unitLabel })
  const isSeries = isHostRecurring && reminder.relatedOccurrenceStart == null

  return (
    <li className={styles.row}>
      <p className={styles.text}>
        {text}
        {isSeries && t('reminders.scope.series')}
      </p>
      <Button
        variant="default"
        className={styles.remove}
        aria-label={t('reminders.removeLabel')}
        aria-busy={isRemoving || undefined}
        onClick={() => !isRemoving && onRemove(reminder.id)}
      >
        {isRemoving ? t('reminders.removing') : t('reminders.remove')}
      </Button>
    </li>
  )
}

export default ReminderRow
