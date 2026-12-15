import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { INVITE_DECISIONS } from '../notifications.constants.js'
import styles from './NotificationInviteActions.module.css'

const NotificationInviteActions = ({ pendingDecision, describedBy, onRespond }) => {
  const { t } = useTranslation('notifications')
  const isPending = pendingDecision !== null
  const handleClick = (decision) => (isPending ? undefined : onRespond(decision))

  return (
    <div className={styles.actions}>
      <Button
        variant="default"
        className={clsx(styles.action, styles.accept)}
        aria-disabled={isPending || undefined}
        aria-describedby={describedBy}
        onClick={() => handleClick(INVITE_DECISIONS.accept)}
      >
        {pendingDecision === INVITE_DECISIONS.accept ? t('actions.accepting') : t('actions.accept')}
      </Button>
      <Button
        variant="default"
        className={clsx(styles.action, styles.decline)}
        aria-disabled={isPending || undefined}
        aria-describedby={describedBy}
        onClick={() => handleClick(INVITE_DECISIONS.decline)}
      >
        {pendingDecision === INVITE_DECISIONS.decline ? t('actions.declining') : t('actions.decline')}
      </Button>
    </div>
  )
}

export default NotificationInviteActions
