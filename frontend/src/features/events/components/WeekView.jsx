import { useState } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaErrorState from './AgendaErrorState.jsx'
import UpdatingIndicator from './UpdatingIndicator.jsx'
import WeekTimeline from './WeekTimeline.jsx'
import layout from './calendarViewLayout.module.css'
import styles from './WeekView.module.css'

const WeekView = ({ headingId, heading, rangeLabel, days, events, isLoading, isStale, errorKey, onRetry, ...timelineProps }) => {
  const { t } = useTranslation('events')
  const [hasLoaded, setHasLoaded] = useState(false)
  const showError = Boolean(errorKey) && events.length === 0
  const isBusy = !showError && (isLoading || isStale)

  if (!hasLoaded && !isLoading && !isStale) {
    setHasLoaded(true)
  }

  return (
    <section aria-labelledby={headingId} aria-busy={isBusy} className={layout.view}>
      <div className={layout.headingRow}>
        <h2 id={headingId} tabIndex={-1} className={clsx(layout.heading, styles.heading)}>
          {heading} <span className={styles.range}>{rangeLabel}</span>
        </h2>
        {isBusy && <UpdatingIndicator label={t(isLoading ? 'agenda.loading' : 'agenda.updating')} />}
      </div>
      {showError && <AgendaErrorState errorKey={errorKey} onRetry={onRetry} />}
      {!showError && !hasLoaded && <p className={layout.loading}>{t('agenda.loading')}</p>}
      {!showError && hasLoaded && <WeekTimeline days={days} events={events} isToggleLocked={isStale} {...timelineProps} />}
    </section>
  )
}

export default WeekView
