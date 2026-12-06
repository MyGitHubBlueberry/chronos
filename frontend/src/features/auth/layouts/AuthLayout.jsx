import BrandLogo from '../../../shared/ui/BrandLogo/BrandLogo.jsx'
import { messages } from '../../../shared/i18n/messages.js'
import styles from './AuthLayout.module.css'

function AuthLayout({ aside, children }) {
  return (
    <div className={styles.layout}>
      <header className={styles.side}>
        <div className={styles.brand}>
          <BrandLogo className={styles.logo} />
          <div className={styles.brandText}>
            <p className={styles.name}>{messages.brand.name}</p>
            <p className={styles.tagline}>{messages.brand.tagline}</p>
          </div>
        </div>
        {aside ? <div className={styles.intro}>{aside}</div> : null}
      </header>
      <main className={styles.panel}>
        <div className={styles.panelInner}>{children}</div>
      </main>
    </div>
  )
}

export default AuthLayout
