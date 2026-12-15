import { Form, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { INVITE_TOKEN_PARAM } from '../invites.constants.js'
import styles from './InviteSwitchAccountButton.module.css'

const InviteSwitchAccountButton = ({ token }) => {
  const { t } = useTranslation('invites')
  const navigation = useNavigation()
  const isSwitching = navigation.state !== 'idle' && navigation.formAction === ROUTES.logout

  const handleSubmit = (event) => {
    if (isSwitching) event.preventDefault()
  }

  return (
    <Form method="post" action={ROUTES.logout} replace className={styles.form} onSubmit={handleSubmit}>
      <input type="hidden" name={INVITE_TOKEN_PARAM} value={token} />
      <Button
        type="submit"
        className={styles.button}
        aria-disabled={isSwitching || undefined}
        aria-busy={isSwitching || undefined}
      >
        {isSwitching ? t('actions.switchingAccount') : t('actions.switchAccount')}
      </Button>
    </Form>
  )
}

export default InviteSwitchAccountButton
