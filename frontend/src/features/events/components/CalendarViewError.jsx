import { Link as RouterLink, useParams, useRevalidator, useRouteError } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { queryClient } from '../../../shared/query/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { REVALIDATOR_IDLE_STATE } from '../../../shared/router/router.constants.js'
import { CALENDAR_MISSING_STATUSES } from '../calendarView.constants.js'
import { EVENTS_ROUTE_PARAMS } from '../events.constants.js'
import { isCalendarMissing } from '../isCalendarMissing.js'
import { toEventErrorKey } from '../toEventErrorKey.js'
import styles from './CalendarViewError.module.css'

const CalendarViewError = () => {
  const { t } = useTranslation('events')
  const error = useRouteError()
  const calendarId = useParams()[EVENTS_ROUTE_PARAMS.calendarId]
  const revalidator = useRevalidator()
  const isMissing = isCalendarMissing(queryClient, calendarId, error, CALENDAR_MISSING_STATUSES)
  const isRetrying = revalidator.state !== REVALIDATOR_IDLE_STATE

  const handleRetry = () => {
    if (!isRetrying) revalidator.revalidate()
  }

  return (
    <div className={styles.error}>
      <h1 className={styles.title}>{t(isMissing ? 'notFound.title' : 'notFound.loadErrorTitle')}</h1>
      <p className={styles.text}>{isMissing ? t('notFound.text') : t(toEventErrorKey(error))}</p>
      <div className={styles.actions}>
        {!isMissing && (
          <Button variant="primary" aria-disabled={isRetrying} onClick={handleRetry}>
            {t(isRetrying ? 'notFound.retrying' : 'notFound.retry')}
          </Button>
        )}
        <Button as={RouterLink} to={ROUTES.calendars} variant="default">
          {t('notFound.back')}
        </Button>
      </div>
    </div>
  )
}

export default CalendarViewError
