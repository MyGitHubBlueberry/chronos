import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { ChevronLeftIcon, ChevronRightIcon } from '../../../shared/ui/icons/index.js'
import hidden from './visuallyHidden.module.css'
import styles from './CalendarNavigator.module.css'

const CalendarNavigator = ({
  headingId,
  heading,
  announcement,
  previousLabel,
  nextLabel,
  canGoPrevious = true,
  canGoNext = true,
  onPrevious,
  onNext,
  onToday,
}) => {
  const { t } = useTranslation('events')

  return (
    <div className={styles.navigator}>
      <h2 id={headingId} className={styles.month}>
        {heading}
      </h2>
      <div className={styles.controls}>
        <Button variant="default" className={styles.today} onClick={onToday}>
          {t('week.today')}
        </Button>
        <IconButton
          label={previousLabel}
          icon={<ChevronLeftIcon className={styles.chevron} />}
          disabled={!canGoPrevious}
          onClick={onPrevious}
        />
        <IconButton
          label={nextLabel}
          icon={<ChevronRightIcon className={styles.chevron} />}
          disabled={!canGoNext}
          onClick={onNext}
        />
      </div>
      <p className={hidden.visuallyHidden} aria-live="polite">
        {announcement}
      </p>
    </div>
  )
}

export default CalendarNavigator
