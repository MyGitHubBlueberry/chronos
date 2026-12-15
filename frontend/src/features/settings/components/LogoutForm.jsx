import { useEffect, useRef } from 'react'
import { Form, useNavigation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import styles from './LogoutForm.module.css'

const LogoutForm = () => {
  const { t } = useTranslation('settings')
  const navigation = useNavigation()
  const submittedRef = useRef(false)
  const isLoggingOut = navigation.state !== 'idle' && navigation.formAction === ROUTES.logout

  useEffect(() => {
    if (navigation.state === 'idle') submittedRef.current = false
  }, [navigation.state])

  const handleSubmit = (event) => {
    if (submittedRef.current) {
      event.preventDefault()
      return
    }

    submittedRef.current = true
  }

  return (
    <Form method="post" action={ROUTES.logout} onSubmit={handleSubmit}>
      <Button type="submit" variant="destructive" className={styles.button} aria-busy={isLoggingOut || undefined}>
        {isLoggingOut ? t('logoutPending') : t('logout')}
      </Button>
    </Form>
  )
}

export default LogoutForm
