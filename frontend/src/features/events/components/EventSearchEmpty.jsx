import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaEmptyState from './AgendaEmptyState.jsx'

const EventSearchEmpty = ({ range, query }) => {
  const { t } = useTranslation('events')

  return (
    <AgendaEmptyState
      plain
      title={t('search.noResultsTitle')}
      text={t('search.noResultsText', { ...range, query: isolate(query.trim()) })}
    />
  )
}

export default EventSearchEmpty
