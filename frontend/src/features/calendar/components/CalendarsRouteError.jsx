import { useRevalidator, useRouteError } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { REVALIDATOR_IDLE_STATE } from '../../../shared/router/router.constants.js'
import { CALENDAR_ERROR_KEYS } from '../calendar.constants.js'
import { toCalendarErrorKey } from '../toCalendarErrorKey.js'
import CalendarsEmptyState from './CalendarsEmptyState.jsx'
import styles from './CalendarsRouteError.module.css'

const CalendarsRouteError = () => {
  const { t } = useTranslation('calendar')
  const error = useRouteError()
  const revalidator = useRevalidator()
  const isNetworkError = toCalendarErrorKey(error) === CALENDAR_ERROR_KEYS.network
  const isRetrying = revalidator.state !== REVALIDATOR_IDLE_STATE

  return (
    <div className={styles.page}>
      <h1>{t('title')}</h1>
      <CalendarsEmptyState
        title={t('errors.loadTitle')}
        text={t(isNetworkError ? CALENDAR_ERROR_KEYS.network : CALENDAR_ERROR_KEYS.unknown)}
        action={
          <Button variant="default" aria-busy={isRetrying || undefined} onClick={() => revalidator.revalidate()}>
            {isRetrying ? t('errors.retrying') : t('errors.retry')}
          </Button>
        }
      />
    </div>
  )
}

export default CalendarsRouteError
