import { Link as RouterLink } from 'react-router'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { ChevronLeftIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { EVENT_FALLBACK_COLOR } from '../calendarView.constants.js'
import styles from './NewEventHeader.module.css'

const NewEventHeader = ({ calendar, backTo, heading, headingRef }) => {
  const { t } = useTranslation('events')

  return (
    <header className={styles.header}>
      <RouterLink to={backTo} replace className={styles.back} aria-label={t('newEventPage.back', { title: isolate(calendar.title) })}>
        <ChevronLeftIcon size={ICON_SIZES.medium} className={styles.backIcon} />
        <span
          className={styles.dot}
          style={{ '--calendar-color': calendar.displayColor ?? EVENT_FALLBACK_COLOR }}
          aria-hidden="true"
        />
        <span dir="auto" className={styles.backLabel}>
          {calendar.title}
        </span>
      </RouterLink>
      <h1 ref={headingRef} tabIndex={-1} className={styles.title}>{heading}</h1>
    </header>
  )
}

export default NewEventHeader
