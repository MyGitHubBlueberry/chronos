import clsx from 'clsx'
import BrandLogo from '../../../shared/ui/BrandLogo/BrandLogo.jsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import styles from './AuthLayout.module.css'

const AuthLayout = ({ greeting, aside, footer, tabs, children, mirrored = false }) => {
  const { t } = useTranslation('brand')

  return (
    <div className={clsx(styles.layout, mirrored && styles.mirrored)}>
      <div className={styles.content}>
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
          {tabs}
          <div className={styles.panelInner}>{children}</div>
        </main>
      </div>
      {footer ? (
        <footer className={styles.footer}>
          <p className="text-footnote">{footer}</p>
        </footer>
      ) : null}
    </div>
  )
}

export default AuthLayout
