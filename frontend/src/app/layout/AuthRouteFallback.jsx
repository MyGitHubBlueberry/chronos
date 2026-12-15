import { useTranslation } from '../../shared/i18n/useTranslation.js'
import BrandLogo from '../../shared/ui/BrandLogo/BrandLogo.jsx'
import styles from '../../features/auth/layouts/AuthStatusLayout.module.css'

const AuthRouteFallback = () => {
  const { t } = useTranslation('brand')

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <BrandLogo className={styles.logo} />
          <p className={styles.name}>{t('name')}</p>
        </div>
      </header>
      <main aria-busy="true" className={styles.main} />
    </div>
  )
}

export default AuthRouteFallback
