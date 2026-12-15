import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AgendaErrorState from './AgendaErrorState.jsx'
import UpdatingIndicator from './UpdatingIndicator.jsx'
import layout from './calendarViewLayout.module.css'
import hidden from './visuallyHidden.module.css'

const CalendarGridView = ({ headingId, heading, hasEvents, isLoading, isStale, errorKey, onRetry, footer, children }) => {
  const { t } = useTranslation('events')
  const showError = Boolean(errorKey) && !hasEvents
  const isBusy = !showError && (isLoading || isStale)

  return (
    <section aria-labelledby={headingId} aria-busy={isBusy} className={layout.view}>
      <h2 id={headingId} tabIndex={-1} className={hidden.visuallyHidden}>
        {heading}
      </h2>
      {isBusy && (
        <div className={layout.status}>
          <UpdatingIndicator label={t(isLoading ? 'agenda.loading' : 'agenda.updating')} />
        </div>
      )}
      {showError ? <AgendaErrorState errorKey={errorKey} onRetry={onRetry} /> : children}
      {footer}
    </section>
  )
}

export default CalendarGridView
