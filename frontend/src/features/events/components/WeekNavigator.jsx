import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ChevronLeftIcon, ChevronRightIcon } from '../../../shared/ui/icons/index.js'
import styles from './WeekNavigator.module.css'

const WeekNavigator = ({ headingId, monthLabel, weekRange, onPrevious, onNext, onToday }) => {
  const { t } = useTranslation('events')

  return (
    <div className={styles.navigator}>
      <h2 id={headingId} className={styles.month}>
        {monthLabel}
      </h2>
      <div className={styles.controls}>
        <Button variant="default" className={styles.today} onClick={onToday}>
          {t('week.today')}
        </Button>
        <IconButton label={t('week.previous')} icon={<ChevronLeftIcon className={styles.chevron} />} onClick={onPrevious} />
        <IconButton label={t('week.next')} icon={<ChevronRightIcon className={styles.chevron} />} onClick={onNext} />
      </div>
      <p className={styles.announcement} aria-live="polite">
        {t('week.label', { range: weekRange })}
      </p>
    </div>
  )
}

export default WeekNavigator
