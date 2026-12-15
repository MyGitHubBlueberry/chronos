import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaErrorState from './AgendaErrorState.jsx'
import { CALENDAR_VIEW_MODES } from '../calendarView.constants.js'
import { toDayKey } from '../dates/toDayKey.js'
import AgendaEventList from './AgendaEventList.jsx'
import AgendaNoEvents from './AgendaNoEvents.jsx'
import DayTimeline from './DayTimeline.jsx'
import styles from './AgendaList.module.css'

const AgendaList = ({
  headingId,
  heading,
  view,
  day,
  now,
  dayLabel,
  events,
  isLoading,
  isStale,
  errorKey,
  isCategoryFiltered,
  type,
  onRetry,
  onShowAllCategories,
  onClearFilters,
  ...listProps
}) => {
  const { t } = useTranslation('events')
  const hasEvents = events.length > 0
  const showError = Boolean(errorKey) && !hasEvents
  const showLoading = !showError && !hasEvents && (isLoading || isStale)
  const showEmpty = !showError && !showLoading && !hasEvents
  const isTimeline = view === CALENDAR_VIEW_MODES.timeline
  const isUpdating = isStale && hasEvents

  return (
    <section aria-labelledby={headingId} aria-busy={isStale || isLoading} className={styles.agenda}>
      <div className={styles.headingRow}>
        <h2 id={headingId} tabIndex={-1} className={styles.heading}>
          {heading}
        </h2>
        {isUpdating && (
          <span className={styles.updating} aria-hidden="true">
            <span className={styles.spinner} />
            {t('agenda.updating')}
          </span>
        )}
      </div>
      <div className={styles.content}>
        {showError && <AgendaErrorState errorKey={errorKey} onRetry={onRetry} />}
        {showLoading && <p className={styles.loading}>{t('agenda.loading')}</p>}
        {showEmpty && (
          <AgendaNoEvents
            isCategoryFiltered={isCategoryFiltered}
            type={type}
            onShowAllCategories={onShowAllCategories}
            onClearFilters={onClearFilters}
          />
        )}
        {hasEvents && isTimeline && (
          <DayTimeline
            key={toDayKey(day)}
            events={events}
            day={day}
            now={now}
            label={dayLabel}
            isToggleLocked={isStale}
            {...listProps}
          />
        )}
        {hasEvents && !isTimeline && (
          <AgendaEventList events={events} isToggleLocked={isStale} {...listProps} />
        )}
      </div>
    </section>
  )
}

export default AgendaList
