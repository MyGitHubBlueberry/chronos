import { useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Fab from '../../../shared/ui/Fab/Fab.jsx'
import { PlusIcon } from '../../../shared/ui/icons/index.js'
import { CALENDAR_ELEMENT_ID_PREFIXES, CALENDAR_FILTERS, CALENDARS_EMPTY_HEADING_ID } from '../calendar.constants.js'
import CalendarsNotice from '../components/CalendarsNotice.jsx'
import CalendarsResults from '../components/CalendarsResults.jsx'
import CalendarsResultsStatus from '../components/CalendarsResultsStatus.jsx'
import CalendarsToolbar from '../components/CalendarsToolbar.jsx'
import { getCalendarsEmptyState } from '../components/getCalendarsEmptyState.js'
import NewCalendarDialog from '../components/NewCalendarDialog.jsx'
import { useCalendarFilters } from '../hooks/useCalendarFilters.js'
import { useCalendarPreferenceActions } from '../hooks/useCalendarPreferenceActions.js'
import { useCalendarsNotice } from '../hooks/useCalendarsNotice.js'
import { useLocationNotice } from '../hooks/useLocationNotice.js'
import { usePendingFocus } from '../hooks/usePendingFocus.js'
import { isPointerEvent } from '../isPointerEvent.js'
import { groupCalendars } from '../queries/groupCalendars.js'
import { useCalendars } from '../queries/useCalendars.js'
import { toCalendarElementId } from '../toCalendarElementId.js'
import styles from './CalendarsPage.module.css'

const findNeighbour = (ordered, calendar) => {
  const index = ordered.findIndex(({ id }) => id === calendar.id)

  return ordered[index + 1] ?? ordered[index - 1]
}

const CalendarsPage = () => {
  const { t } = useTranslation('calendar')
  const calendars = useCalendars()
  const { filters, setQuery, toggleFilter, setFilter, clearFilters } = useCalendarFilters()
  const { notice, showHiddenNotice, showCreatedNotice, showInfoNotice, showErrorNotice, dismissNotice } =
    useCalendarsNotice()
  const { toggleFavorite, setHidden } = useCalendarPreferenceActions({ onError: showErrorNotice })
  const requestFocus = usePendingFocus(calendars)
  const searchRef = useRef(null)
  const titleRef = useRef(null)
  const [isDialogOpen, setDialogOpen] = useState(false)
  const groups = groupCalendars(calendars, filters)
  const emptyState = getCalendarsEmptyState({ calendars, groups, filters })
  const query = filters.query.trim()
  const resultsCount = groups.favorites.length + groups.others.length
  const resultsMessage = emptyState ? t(emptyState.titleKey, { query }) : t('results', { count: resultsCount })

  if (notice?.undoCalendar && filters.showHidden) dismissNotice()

  useLocationNotice({ titleRef, onNotice: showInfoNotice })

  const handleToggleFavorite = (calendar, event) => {
    const neighbour = findNeighbour([...groups.favorites, ...groups.others], calendar)

    requestFocus(
      [
        toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.favorite, calendar.id),
        neighbour && toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.link, neighbour.id),
        CALENDARS_EMPTY_HEADING_ID,
      ],
      { preventScroll: isPointerEvent(event) },
    )
    dismissNotice()
    toggleFavorite(calendar)
  }

  const handleToggleHidden = (calendar, event) => {
    const isHidden = !calendar.isHidden

    if (isHidden && !filters.showHidden) {
      showHiddenNotice(calendar, { focusUndo: !isPointerEvent(event) })
    } else {
      dismissNotice()
    }

    setHidden(calendar, isHidden)
  }

  const handleUndo = (event) => {
    const calendar = notice?.undoCalendar

    if (!calendar) return

    requestFocus([toCalendarElementId(CALENDAR_ELEMENT_ID_PREFIXES.hide, calendar.id)], {
      preventScroll: isPointerEvent(event),
    })
    dismissNotice()
    setHidden(calendar, false)
  }

  const handleDismiss = (event) => {
    dismissNotice()

    if (!isPointerEvent(event)) searchRef.current?.focus()
  }

  const openDialog = () => setDialogOpen(true)

  return (
    <div className={styles.page}>
      <div className={styles.header}>
        <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
          {t('title')}
        </h1>
        <Button className={styles.newButton} onClick={openDialog}>
          <PlusIcon aria-hidden="true" />
          {t('newCalendar')}
        </Button>
      </div>
      <div>
        <CalendarsToolbar
          filters={filters}
          searchRef={searchRef}
          onQueryChange={setQuery}
          onToggleFilter={toggleFilter}
        />
        <CalendarsNotice notice={notice} onUndo={handleUndo} onDismiss={handleDismiss} />
        <CalendarsResultsStatus message={query ? resultsMessage : ''} />
      </div>
      <CalendarsResults
        groups={groups}
        emptyState={emptyState}
        query={query}
        onToggleFavorite={handleToggleFavorite}
        onToggleHidden={handleToggleHidden}
        onCreate={openDialog}
        onClearFilters={clearFilters}
        onShowAll={() => setFilter(CALENDAR_FILTERS.favoritesOnly, false)}
      />
      <Fab label={t('newCalendar')} className={styles.fab} onClick={openDialog} />
      <NewCalendarDialog open={isDialogOpen} onClose={() => setDialogOpen(false)} onCreated={showCreatedNotice} />
    </div>
  )
}

export default CalendarsPage
