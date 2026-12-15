import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useDebouncedValue } from '../../calendar/hooks/useDebouncedValue.js'
import { EVENT_SEARCH_ANNOUNCE_DELAY_MS, EVENT_SEARCH_STATUSES } from '../search/eventSearch.constants.js'
import hidden from './visuallyHidden.module.css'

const announcementFor = (search, t) => {
  if (search.status === EVENT_SEARCH_STATUSES.loading) return t('search.loading')
  if (search.status === EVENT_SEARCH_STATUSES.error) return t(search.errorKey)
  if (search.status === EVENT_SEARCH_STATUSES.empty) return t('search.noResultsTitle')
  if (search.status !== EVENT_SEARCH_STATUSES.results) return ''

  const { total, shownCount } = search.result

  return shownCount < total ? t('search.capped', { shown: shownCount, total }) : t('search.count', { count: total })
}

const EventSearchAnnouncer = ({ search, isActive }) => {
  const { t } = useTranslation('events')
  const announcement = useDebouncedValue(isActive ? announcementFor(search, t) : '', EVENT_SEARCH_ANNOUNCE_DELAY_MS)

  return (
    <span role="status" className={hidden.visuallyHidden}>
      {isActive ? announcement : ''}
    </span>
  )
}

export default EventSearchAnnouncer
