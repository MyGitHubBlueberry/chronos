import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const ForgotPasswordPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout>
      <h1>{t('status.forgotPassword.title')}</h1>
      <p><strong>{t('status.comingSoon')}</strong></p>
    </AuthStatusLayout>
  )
}

export default ForgotPasswordPage
