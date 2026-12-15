import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { searchDateFormatters } from '../search/searchDateFormatters.js'
import EventSearchResultItem from './EventSearchResultItem.jsx'
import styles from './EventSearchDayGroup.module.css'

const EventSearchDayGroup = ({ group, isToday, displayContext, onSelect }) => {
  const { t } = useTranslation('events')
  const headingId = useId()
  const date = searchDateFormatters.day.format(group.day)

  return (
    <div className={styles.day}>
      <h2 id={headingId} className={styles.heading}>
        {isToday ? t('search.todayHeading', { date }) : date}
      </h2>
      <ul role="list" aria-labelledby={headingId} className={styles.list}>
        {group.events.map((event) => (
          <EventSearchResultItem
            key={event.key}
            event={event}
            displayContext={displayContext}
            onSelect={onSelect}
          />
        ))}
      </ul>
    </div>
  )
}

export default EventSearchDayGroup
