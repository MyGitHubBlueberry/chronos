import BrandLogo from '../../../shared/ui/BrandLogo/BrandLogo.jsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import styles from './AuthLayout.module.css'

const AuthLayout = ({ greeting, aside, children }) => {
  const { t } = useTranslation('brand')

  return (
    <div className={styles.layout}>
      <header className={styles.side}>
        <div className={styles.brand}>
          <BrandLogo className={styles.logo} />
          <div className={styles.brandText}>
            <p className={styles.name}>{t('name')}</p>
            <p className={styles.tagline}>{t('tagline')}</p>
          </div>
        </div>
        {greeting || aside ? (
          <div className={styles.intro}>
            {greeting ? <p className={styles.greeting}>{greeting}</p> : null}
            {aside}
          </div>
        ) : null}
      </header>
      <main className={styles.panel}>
        <div className={styles.panelInner}>{children}</div>
      </main>
    </div>
  )
}

export default AuthLayout
