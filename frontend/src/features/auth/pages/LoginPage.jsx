import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Link from '../../../shared/ui/Link/Link.jsx'
import LoginForm from '../components/LoginForm.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

const LoginPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthLayout
      aside={
        <>
          <h2>{t('login.welcome')}</h2>
          <p><strong>{t('login.lead')}</strong></p>
          <Link as={RouterLink} to={ROUTES.register}>{t('login.switchLabel')}</Link>
        </>
      }
    >
      <h1>{t('login.title')}</h1>
      <LoginForm />
    </AuthLayout>
  )
}

export default LoginPage
