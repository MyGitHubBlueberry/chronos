import { NavLink } from 'react-router'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import { APP_NAV_ITEMS, APP_TAB_BAR_ICON_SIZE } from './appLayout.constants.js'
import styles from './AppTabBar.module.css'

const AppTabBar = () => {
  const { t } = useTranslation('app')

  return (
    <nav aria-label={t('shell.navLabel')} className={styles.tabBar}>
      <ul className={styles.list}>
        {APP_NAV_ITEMS.map(({ to, Icon, labelKey }) => (
          <li key={to} className={styles.item}>
            <NavLink to={to} className={styles.link}>
              <Icon size={APP_TAB_BAR_ICON_SIZE} />
              <span className={styles.label}>{t(labelKey)}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default AppTabBar
