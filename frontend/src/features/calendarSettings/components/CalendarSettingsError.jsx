import { useEffect, useRef } from 'react'
import { Link as RouterLink, useParams, useRevalidator, useRouteError } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { queryClient } from '../../../shared/query/index.js'
import { REVALIDATOR_IDLE_STATE } from '../../../shared/router/router.constants.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { calendarDetailQueryOptions } from '../../events/queries/calendarDetailQueryOptions.js'
import { CALENDAR_SETTINGS_ROUTE_PARAMS } from '../calendarSettings.constants.js'
import { QUERY_ERROR_STATUS, SETTINGS_MISSING_STATUSES } from '../calendarSettingsView.constants.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import styles from './CalendarSettingsError.module.css'

const CalendarSettingsError = () => {
  const { t } = useTranslation('calendarSettings')
  const error = useRouteError()
  const calendarId = useParams()[CALENDAR_SETTINGS_ROUTE_PARAMS.calendarId]
  const revalidator = useRevalidator()
  const titleRef = useRef(null)
  const detailState = queryClient.getQueryState(calendarDetailQueryOptions(calendarId).queryKey)
  const isMissing =
    detailState?.status === QUERY_ERROR_STATUS && SETTINGS_MISSING_STATUSES.includes(detailState.error?.status)
  const isRetrying = revalidator.state !== REVALIDATOR_IDLE_STATE

  useEffect(() => {
    titleRef.current?.focus()
  }, [])

  const handleRetry = () => {
    if (!isRetrying) revalidator.revalidate()
  }

  return (
    <div className={styles.error}>
      <h1 ref={titleRef} tabIndex={-1} className={styles.title}>
        {t(isMissing ? 'notFound.title' : 'notFound.loadErrorTitle')}
      </h1>
      <p className={styles.text}>{isMissing ? t('notFound.text') : t(toCalendarSettingsErrorKey(error))}</p>
      <div className={styles.actions}>
        {!isMissing && (
          <Button aria-disabled={isRetrying} aria-busy={isRetrying || undefined} onClick={handleRetry}>
            {t(isRetrying ? 'notFound.retrying' : 'notFound.retry')}
          </Button>
        )}
        <Button as={RouterLink} to={ROUTES.calendars} variant={isMissing ? 'primary' : 'default'}>
          {t('notFound.back')}
        </Button>
      </div>
    </div>
  )
}

export default CalendarSettingsError
