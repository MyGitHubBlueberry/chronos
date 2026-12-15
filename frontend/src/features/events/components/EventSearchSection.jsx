import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { EVENT_SEARCH_SECTION_LABEL_KEYS } from '../search/eventSearch.constants.js'
import EventSearchDayGroup from './EventSearchDayGroup.jsx'
import styles from './EventSearchSection.module.css'

const EventSearchSection = ({ section, todayKey, ...groupProps }) => {
  const { t } = useTranslation('events')
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={labelId} className={styles.section}>
      <p id={labelId} className={styles.label}>
        {t(EVENT_SEARCH_SECTION_LABEL_KEYS[section.id])}
      </p>
      {section.groups.map((group) => (
        <EventSearchDayGroup key={group.dayKey} group={group} isToday={group.dayKey === todayKey} {...groupProps} />
      ))}
    </div>
  )
}

export default EventSearchSection
