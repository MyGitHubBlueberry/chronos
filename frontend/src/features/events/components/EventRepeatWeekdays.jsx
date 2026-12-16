import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Chip from '../../../shared/ui/Chip/Chip.jsx'
import styles from './EventRepeatWeekdays.module.css'

const EventRepeatWeekdays = ({ options, onToggle }) => {
  const { t } = useTranslation('events')
  const labelId = useId()
  const hintId = useId()
  const lockedDay = options.find((option) => option.isLocked)

  return (
    <div role="group" aria-labelledby={labelId} className={styles.field}>
      <p id={labelId} className={styles.label}>
        {t('form.repeat.onDays')}
      </p>
      <div className={styles.days}>
        {options.map((option) => (
          <Chip
            key={option.value}
            selected={option.isSelected}
            className={styles.day}
            aria-label={option.longLabel}
            aria-disabled={option.isLocked || undefined}
            aria-describedby={option.isLocked ? hintId : undefined}
            onClick={() => {
              if (!option.isLocked) onToggle(option.value)
            }}
          >
            {option.label}
          </Chip>
        ))}
      </div>
      {lockedDay && (
        <p id={hintId} className={styles.hint}>
          {t('form.repeat.lockedDayHint', { day: lockedDay.longLabel })}
        </p>
      )}
    </div>
  )
}

export default EventRepeatWeekdays
