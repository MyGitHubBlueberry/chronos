import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaErrorState from './AgendaErrorState.jsx'
import AgendaEventList from './AgendaEventList.jsx'
import AgendaNoEvents from './AgendaNoEvents.jsx'
import styles from './AgendaList.module.css'

const AgendaList = ({
  headingId,
  heading,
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

  return (
    <section aria-labelledby={headingId} aria-busy={isStale || isLoading} className={styles.agenda}>
      <h2 id={headingId} className={styles.heading}>
        {heading}
      </h2>
      <div className={styles.content} data-stale={isStale && hasEvents}>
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
        {hasEvents && <AgendaEventList events={events} isToggleLocked={isStale} {...listProps} />}
      </div>
    </section>
  )
}

export default AgendaList
