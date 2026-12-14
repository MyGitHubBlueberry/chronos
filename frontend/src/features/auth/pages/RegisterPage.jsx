import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import AuthTabs from '../components/AuthTabs.jsx'
import RegisterForm from '../components/RegisterForm.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import styles from './RegisterPage.module.css'

const RegisterPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthLayout
      greeting={t('register.welcome')}
      aside={
        <>
          <h4>{t('register.lead')}</h4>
          <Button as={RouterLink} to={ROUTES.login} variant="default" className={styles.switchButton}>{t('register.switchLabel')}</Button>
        </>
      }
      tabs={<AuthTabs />}
      mirrored
    >
      <h1 className="visually-hidden-mobile">{t('register.title')}</h1>
      <RegisterForm />
    </AuthLayout>
  )
}

export default RegisterPage
