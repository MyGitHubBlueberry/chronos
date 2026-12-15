import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Link from '../../../shared/ui/Link/Link.jsx'
import statusStyles from '../../auth/authStatus.module.css'
import { INVITE_INTENTS } from '../invites.constants.js'
import styles from './InviteJoinActions.module.css'

const InviteJoinActions = ({ joinLabelKey, joiningLabelKey, pendingIntent, onJoin, onDecline, onDismiss }) => {
  const { t } = useTranslation('invites')
  const isBusy = pendingIntent !== null
  const isJoining = pendingIntent === INVITE_INTENTS.join
  const isDeclining = pendingIntent === INVITE_INTENTS.decline

  const handleDismiss = (event) => {
    if (isBusy) {
      event.preventDefault()
      return
    }

    onDismiss()
  }

  return (
    <div className={styles.group}>
      <div className={statusStyles.actions}>
        <Button aria-disabled={isBusy || undefined} aria-busy={isJoining || undefined} onClick={isBusy ? undefined : onJoin}>
          {isJoining ? t(joiningLabelKey) : t(joinLabelKey)}
        </Button>
        {onDecline ? (
          <Button
            variant="default"
            aria-disabled={isBusy || undefined}
            aria-busy={isDeclining || undefined}
            onClick={isBusy ? undefined : onDecline}
          >
            {isDeclining ? t('preview.declining') : t('preview.decline')}
          </Button>
        ) : null}
      </div>
      <Link
        as={RouterLink}
        to={ROUTES.calendars}
        replace
        className={styles.dismiss}
        aria-disabled={isBusy || undefined}
        onClick={handleDismiss}
      >
        {t('preview.notNow')}
      </Link>
    </div>
  )
}

export default InviteJoinActions
