import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import statusStyles from '../../auth/authStatus.module.css'
import { toInviteAuthHref } from '../toInviteAuthHref.js'

const InviteGuestActions = ({ loginLabelKey }) => {
  const { t } = useTranslation('invites')

  return (
    <div className={statusStyles.actions}>
      <Button as={RouterLink} to={toInviteAuthHref(ROUTES.login)}>
        {t(loginLabelKey)}
      </Button>
      <Button as={RouterLink} to={toInviteAuthHref(ROUTES.register)} variant="default">
        {t('preview.guestRegister')}
      </Button>
    </div>
  )
}

export default InviteGuestActions
