import BrandLogo from '../../../shared/ui/BrandLogo/BrandLogo.jsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import styles from './AuthStatusLayout.module.css'

const AuthStatusLayout = ({ icon, children, footer }) => {
  const { t } = useTranslation('brand')

  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <div className={styles.brand}>
          <BrandLogo className={styles.logo} />
          <p className={styles.name}>{t('name')}</p>
        </div>
      </header>
      <main className={styles.main}>
        <div className={styles.column}>
          {icon ? (
            <div className={styles.icon} aria-hidden="true">
              {icon}
            </div>
          ) : null}
          {children}
        </div>
      </main>
      {footer ? (
        <footer className={styles.footer}>
          <p className="text-footnote">{footer}</p>
        </footer>
      ) : null}
    </div>
  )
}

export default AuthStatusLayout
