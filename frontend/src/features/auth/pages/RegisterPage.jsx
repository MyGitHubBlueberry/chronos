import { Link as RouterLink } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Link from '../../../shared/ui/Link/Link.jsx'
import AuthLayout from '../layouts/AuthLayout.jsx'

const RegisterPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthLayout
      aside={
        <>
          <h2>{t('register.welcome')}</h2>
          <p><strong>{t('register.lead')}</strong></p>
          <Link as={RouterLink} to={ROUTES.login}>{t('register.switchLabel')}</Link>
        </>
      }
    >
      <h1>{t('register.title')}</h1>
    </AuthLayout>
  )
}

export default RegisterPage
