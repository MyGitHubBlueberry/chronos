import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { ChevronLeftIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import CalendarSettingsLink from '../../calendarSettings/components/CalendarSettingsLink.jsx'
import { EVENT_FALLBACK_COLOR } from '../calendarView.constants.js'
import styles from './CalendarViewHeader.module.css'

const readOnlyNoteKey = (calendar) => {
  if (calendar.isHoliday) return 'view.readOnlyHoliday'
  if (calendar.isArchived) return 'view.readOnlyArchived'

  return null
}

const CalendarViewHeader = ({ calendar }) => {
  const { t } = useTranslation('events')
  const noteKey = readOnlyNoteKey(calendar)

  return (
    <header className={styles.header}>
      <RouterLink to={ROUTES.calendars} className={styles.back}>
        <ChevronLeftIcon size={ICON_SIZES.medium} className={styles.backIcon} />
        {t('view.back')}
      </RouterLink>
      <div className={styles.titleRow}>
        <span
          className={styles.dot}
          style={{ '--calendar-color': calendar.displayColor ?? EVENT_FALLBACK_COLOR }}
          aria-hidden="true"
        />
        <h1 className={styles.title}>{calendar.title}</h1>
        <CalendarSettingsLink calendarId={calendar.id} />
      </div>
      {noteKey && <p className={styles.note}>{t(noteKey)}</p>}
    </header>
  )
}

export default CalendarViewHeader
