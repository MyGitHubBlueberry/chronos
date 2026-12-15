import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import EventSearchSection from './EventSearchSection.jsx'
import styles from './EventSearchResults.module.css'

const EventSearchResults = ({ result, todayKey, displayContext, onSelect }) => {
  const { t } = useTranslation('events')
  const isCapped = result.shownCount < result.total

  return (
    <div className={styles.results}>
      <p className={styles.count} aria-hidden="true">
        {t('search.count', { count: result.total })}
      </p>
      {result.sections.map((section) => (
        <EventSearchSection
          key={section.id}
          section={section}
          todayKey={todayKey}
          displayContext={displayContext}
          onSelect={onSelect}
        />
      ))}
      {isCapped && <p className={styles.capped}>{t('search.capped', { shown: result.shownCount, total: result.total })}</p>}
    </div>
  )
}

export default EventSearchResults
