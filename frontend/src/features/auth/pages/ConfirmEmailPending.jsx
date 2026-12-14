import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../layouts/AuthStatusLayout.jsx'
import styles from './ConfirmEmailPage.module.css'

const ConfirmEmailPending = () => {
  const { t } = useTranslation('auth')

  return (
    <AuthStatusLayout>
      <div className={styles.text} role="status">
        <h1>{t('status.confirmEmail.pending.title')}</h1>
        <p>{t('status.confirmEmail.pending.body')}</p>
      </div>
    </AuthStatusLayout>
  )
}

export default ConfirmEmailPending
