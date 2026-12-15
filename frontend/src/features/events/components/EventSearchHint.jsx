import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaEmptyState from './AgendaEmptyState.jsx'

const EventSearchHint = ({ range }) => {
  const { t } = useTranslation('events')

  return <AgendaEmptyState plain title={t('search.hintTitle')} text={t('search.hintText', range)} />
}

export default EventSearchHint
