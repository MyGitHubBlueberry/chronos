import { generatePath, Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { isolateValues } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { CalendarIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import statusStyles from '../../auth/authStatus.module.css'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import { useRetryFailureCount } from '../hooks/useRetryFailureCount.js'
import { toInviteStatusCopyKeys } from '../toInviteStatusCopyKeys.js'
import InviteMessage from './InviteMessage.jsx'
import InviteSwitchAccountButton from './InviteSwitchAccountButton.jsx'
import hiddenStyles from './visuallyHidden.module.css'

const InviteStatusView = ({
  kind,
  values,
  isEvent = false,
  calendarId,
  switchAccountToken,
  onRetry,
  isRetrying = false,
}) => {
  const { t } = useTranslation('invites')
  const retryFailures = useRetryFailureCount(isRetrying)
  const copyKeys = toInviteStatusCopyKeys(kind, isEvent)
  const isolatedValues = isolateValues(values)
  const hasPrimary = Boolean(calendarId || switchAccountToken || onRetry)

  return (
    <AuthStatusLayout
      icon={calendarId ? <CalendarIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} /> : undefined}
    >
      <InviteMessage title={t(copyKeys.title, isolatedValues)} body={t(copyKeys.body, isolatedValues)} />
      {onRetry ? (
        <p role="status" className={hiddenStyles.visuallyHidden}>
          {retryFailures > 0 && !isRetrying ? t('status.stillFailing') : null}
        </p>
      ) : null}
      <div className={statusStyles.actions}>
        {calendarId ? (
          <Button as={RouterLink} to={generatePath(ROUTES.calendar, { calendarId })} replace>
            {t('actions.openCalendar')}
          </Button>
        ) : null}
        {switchAccountToken ? <InviteSwitchAccountButton token={switchAccountToken} /> : null}
        {onRetry ? (
          <Button
            aria-disabled={isRetrying || undefined}
            aria-busy={isRetrying || undefined}
            onClick={isRetrying ? undefined : onRetry}
          >
            {isRetrying ? t('actions.retrying') : t('actions.retry')}
          </Button>
        ) : null}
        <Button as={RouterLink} to={ROUTES.calendars} replace variant={hasPrimary ? 'default' : 'primary'}>
          {t('actions.goToCalendars')}
        </Button>
      </div>
    </AuthStatusLayout>
  )
}

export default InviteStatusView
