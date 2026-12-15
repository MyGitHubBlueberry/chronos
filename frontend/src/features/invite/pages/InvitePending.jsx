import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AuthStatusLayout from '../../auth/layouts/AuthStatusLayout.jsx'
import styles from '../../auth/authStatus.module.css'

const InvitePending = () => {
  const { t } = useTranslation('invite')

  return (
    <AuthStatusLayout>
      <div className={styles.text} role="status">
        <h1>{t('status.loading.title')}</h1>
        <p className={styles.body}>{t('status.loading.body')}</p>
      </div>
    </AuthStatusLayout>
  )
}

export default InvitePending
