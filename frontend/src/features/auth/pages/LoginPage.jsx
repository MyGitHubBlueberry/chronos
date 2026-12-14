import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Link from '../../../shared/ui/Link/Link.jsx'
import AuthTabs from '../components/AuthTabs.jsx'
import LoginForm from '../components/LoginForm.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'
import styles from './LoginPage.module.css'

const LoginPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthLayout
      greeting={t('login.welcome')}
      aside={
        <>
          <h4>{t('login.lead')}</h4>
          <Button as={RouterLink} to={ROUTES.register} variant="default" className={styles.switchButton}>{t('login.switchLabel')}</Button>
        </>
      }
      footer={<Link as={RouterLink} to={ROUTES.forgotPassword}>{t('login.forgotPassword')}</Link>}
      tabs={<AuthTabs />}
    >
      <h1 className="visually-hidden-mobile">{t('login.title')}</h1>
      <LoginForm />
    </AuthLayout>
  )
}

export default LoginPage
