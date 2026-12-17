import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { ChevronLeftIcon, ICON_SIZES, PlusIcon } from '../../../shared/ui/icons/index.js'
import CalendarSettingsLink from '../../calendarSettings/components/CalendarSettingsLink.jsx'
import { CALENDAR_VIEW_MODES, CREATE_SHORTCUT, EVENT_FALLBACK_COLOR } from '../calendarView.constants.js'
import EventSearch from './EventSearch.jsx'
import styles from './CalendarViewHeader.module.css'

const readOnlyNoteKey = (calendar) => {
  if (calendar.isHoliday) return 'view.readOnlyHoliday'
  if (calendar.isArchived) return 'view.readOnlyArchived'

  return null
}

const COMPACT_VIEWS = new Set([CALENDAR_VIEW_MODES.agenda, CALENDAR_VIEW_MODES.timeline])

const CalendarViewHeader = ({ calendar, canCreate, view, newButtonRef, newEventTo, displayContext, onOpenSearchResult }) => {
  const { t } = useTranslation('events')
  const noteKey = readOnlyNoteKey(calendar)
  const expandSearch = !canCreate && COMPACT_VIEWS.has(view)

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
        <h1 className={styles.title}>
          <bdi>{calendar.title}</bdi>
        </h1>
        <div className={styles.actions}>
          <EventSearch
            key={calendar.id}
            displayContext={displayContext}
            expanded={expandSearch}
            onOpenEvent={onOpenSearchResult}
          />
          {canCreate && (
            <Button
              as={RouterLink}
              ref={newButtonRef}
              to={newEventTo}
              aria-keyshortcuts={CREATE_SHORTCUT.ariaKeys}
              className={styles.newButton}
            >
              <PlusIcon aria-hidden="true" />
              {t('entry.newEvent')}
            </Button>
          )}
          <CalendarSettingsLink calendarId={calendar.id} />
        </div>
      </div>
      {noteKey && <p className={styles.note}>{t(noteKey)}</p>}
    </header>
  )
}

export default CalendarViewHeader
