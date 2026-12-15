import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_SEARCH_STATUSES } from '../search/eventSearch.constants.js'
import { searchDateFormatters } from '../search/searchDateFormatters.js'
import AgendaErrorState from './AgendaErrorState.jsx'
import EventSearchEmpty from './EventSearchEmpty.jsx'
import EventSearchHint from './EventSearchHint.jsx'
import EventSearchLoading from './EventSearchLoading.jsx'
import EventSearchResults from './EventSearchResults.jsx'
import styles from './EventSearchPanel.module.css'

const EventSearchPanel = ({ ref, id, search, displayContext, onKeyDown, onSelect }) => {
  const { t } = useTranslation('events')
  const { status } = search
  const range = {
    from: searchDateFormatters.window.format(search.searchWindow.from),
    to: searchDateFormatters.window.format(search.searchWindow.to),
  }
  const isBusy = status === EVENT_SEARCH_STATUSES.loading || search.isSettling || search.isRefreshing

  return (
    <section
      ref={ref}
      id={id}
      aria-label={t('search.resultsLabel')}
      aria-busy={isBusy}
      className={styles.panel}
      onKeyDown={onKeyDown}
    >
      {status === EVENT_SEARCH_STATUSES.idle && <EventSearchHint range={range} />}
      {status === EVENT_SEARCH_STATUSES.loading && <EventSearchLoading />}
      {status === EVENT_SEARCH_STATUSES.error && (
        <AgendaErrorState plain errorKey={search.errorKey} onRetry={search.onRetry} />
      )}
      {status === EVENT_SEARCH_STATUSES.empty && <EventSearchEmpty range={range} query={search.query} />}
      {status === EVENT_SEARCH_STATUSES.results && (
        <EventSearchResults
          result={search.result}
          todayKey={search.todayKey}
          displayContext={displayContext}
          onSelect={onSelect}
        />
      )}
    </section>
  )
}

export default EventSearchPanel
