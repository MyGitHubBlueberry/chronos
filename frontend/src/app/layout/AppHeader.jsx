import { NavLink } from 'react-router'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import BrandLogo from '../../shared/ui/BrandLogo/BrandLogo.jsx'
import IconButton from '../../shared/ui/IconButton/IconButton.jsx'
import { ROUTES } from '../routes.constants.js'
import { APP_HEADER_NAV_ITEMS } from './appLayout.constants.js'
import styles from './AppHeader.module.css'

const AppHeader = () => {
  const { t } = useTranslation('app')
  const { t: tBrand } = useTranslation('brand')

  return (
    <header className={styles.header}>
      <nav aria-label={t('shell.navLabel')} className={styles.nav}>
        <NavLink to={ROUTES.calendars} aria-label={t('shell.brandLink')} className={styles.brand}>
          <BrandLogo className={styles.logo} />
          <span className={styles.wordmark}>{tBrand('name')}</span>
        </NavLink>
        <ul className={styles.actions}>
          {APP_HEADER_NAV_ITEMS.map(({ to, Icon, labelKey }) => (
            <li key={to}>
              <IconButton as={NavLink} to={to} label={t(labelKey)} icon={<Icon />} />
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default AppHeader
