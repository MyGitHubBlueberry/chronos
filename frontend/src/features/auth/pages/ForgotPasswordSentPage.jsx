import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'

const ForgotPasswordSentPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout footer={t('status.spamTip')}>
      <h1>{t('status.forgotPasswordSent.title')}</h1>
      <p><strong>{t('status.comingSoon')}</strong></p>
    </AuthStatusLayout>
  )
}

export default ForgotPasswordSentPage
