import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from '../authStatus.module.css'

const ConfirmEmailPending = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout>
      <div className={styles.text} role="status">
        <h1>{t('status.confirmEmail.pending.title')}</h1>
        <h3>{t('status.confirmEmail.pending.body')}</h3>
      </div>
    </AuthStatusLayout>
  )
}

export default ConfirmEmailPending
