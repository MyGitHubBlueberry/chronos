import { generatePath, Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { ChevronLeftIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { SETTINGS_FALLBACK_COLOR } from '../calendarSettingsView.constants.js'
import styles from './CalendarSettingsHeader.module.css'

const readOnlyNoteKey = (calendar) => {
  if (calendar.isHoliday) return 'page.readOnlyHoliday'
  if (calendar.isArchived) return calendar.isOwner ? 'page.readOnlyArchived' : 'page.readOnlyArchivedMember'

  return null
}

const CalendarSettingsHeader = ({ calendar }) => {
  const { t } = useTranslation('calendarSettings')
  const noteKey = readOnlyNoteKey(calendar)

  return (
    <header className={styles.header}>
      <RouterLink
        to={generatePath(ROUTES.calendar, { calendarId: calendar.id })}
        className={styles.back}
        aria-label={t('page.back', { title: isolate(calendar.title) })}
      >
        <ChevronLeftIcon size={ICON_SIZES.medium} className={styles.backIcon} />
        <span
          className={styles.dot}
          style={{ '--calendar-color': calendar.displayColor ?? SETTINGS_FALLBACK_COLOR }}
          aria-hidden="true"
        />
        <span dir="auto" className={styles.backLabel}>
          {calendar.title}
        </span>
      </RouterLink>
      <h1 className={styles.title}>{t('page.title')}</h1>
      {noteKey && <p className={styles.note}>{t(noteKey)}</p>}
    </header>
  )
}

export default CalendarSettingsHeader
