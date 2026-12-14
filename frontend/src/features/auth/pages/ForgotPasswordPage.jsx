import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { LockResetIcon, ICON_SIZES, ICON_STROKE_WIDTHS } from '../../../shared/ui/icons/index.js'
import ForgotPasswordForm from '../components/ForgotPasswordForm.jsx'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const ForgotPasswordPage = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout
      icon={<LockResetIcon size={ICON_SIZES.hero} strokeWidth={ICON_STROKE_WIDTHS.hero} />}
      footer={t('status.spamTip')}
    >
      <div className={styles.text}>
        <h1>{t('status.forgotPassword.title')}</h1>
        <p className={styles.body}>{t('status.forgotPassword.body')}</p>
      </div>
      <ForgotPasswordForm />
    </AuthStatusLayout>
  )
}

export default ForgotPasswordPage
