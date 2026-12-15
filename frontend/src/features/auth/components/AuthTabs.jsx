import { Link as RouterLink, useLocation } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { withRedirectTarget } from '../redirectTarget.js'
import styles from './AuthTabs.module.css'

const AuthTabs = () => {
  const { t } = useTranslation('auth')
  const { pathname, search } = useLocation()

  return (
    <nav className={styles.tabs} aria-label={t('tabs.label')}>
      <RouterLink
        to={withRedirectTarget(ROUTES.login, search)}
        className={styles.tab}
        aria-current={pathname === ROUTES.login ? 'page' : undefined}
      >
        {t('login.title')}
      </RouterLink>
      <RouterLink
        to={withRedirectTarget(ROUTES.register, search)}
        className={styles.tab}
        aria-current={pathname === ROUTES.register ? 'page' : undefined}
      >
        {t('register.title')}
      </RouterLink>
    </nav>
  )
}

export default AuthTabs
