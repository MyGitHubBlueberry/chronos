import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import statusStyles from '../../auth/authStatus.module.css'

const InviteJoinActions = ({ joinLabelKey, joiningLabelKey, isJoining, onJoin, onDismiss }) => {
  const { t } = useTranslation('invites')

  const handleDismiss = (event) => {
    if (isJoining) {
      event.preventDefault()
      return
    }

    onDismiss()
  }

  return (
    <div className={statusStyles.actions}>
      <Button aria-disabled={isJoining || undefined} aria-busy={isJoining || undefined} onClick={isJoining ? undefined : onJoin}>
        {isJoining ? t(joiningLabelKey) : t(joinLabelKey)}
      </Button>
      <Button
        as={RouterLink}
        to={ROUTES.calendars}
        replace
        variant="default"
        aria-disabled={isJoining || undefined}
        onClick={handleDismiss}
      >
        {t('preview.notNow')}
      </Button>
    </div>
  )
}

export default InviteJoinActions
