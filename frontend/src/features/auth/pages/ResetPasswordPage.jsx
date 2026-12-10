import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const ResetPasswordPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout>
      <h1>{t('status.resetPassword.title')}</h1>
      <p><strong>{t('status.comingSoon')}</strong></p>
    </AuthStatusLayout>
  )
}

export default ResetPasswordPage
