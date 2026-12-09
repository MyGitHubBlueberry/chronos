import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const ResetPasswordSuccessPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout>
      <h1>{t('status.resetPasswordSuccess.title')}</h1>
      <p><strong>{t('status.comingSoon')}</strong></p>
    </AuthStatusLayout>
  )
}

export default ResetPasswordSuccessPage
