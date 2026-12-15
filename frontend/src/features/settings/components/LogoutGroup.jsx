import { Form, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import SettingsGroup from './SettingsGroup.jsx'
import styles from './LogoutGroup.module.css'

const LogoutGroup = () => {
  const { t } = useTranslation('settings')
  const navigation = useNavigation()
  const isLoggingOut = navigation.state === 'submitting' && navigation.formAction === ROUTES.logout

  return (
    <SettingsGroup>
      <Form method="post" action={ROUTES.logout} className={styles.form}>
        <Button type="submit" variant="destructive" className={styles.button} disabled={isLoggingOut}>
          {isLoggingOut ? t('logoutPending') : t('logout')}
        </Button>
      </Form>
    </SettingsGroup>
  )
}

export default LogoutGroup
