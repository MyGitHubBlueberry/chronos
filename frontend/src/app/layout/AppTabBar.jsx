import { NavLink } from 'react-router'
import { useUnreadNotificationsCount } from '../../features/notifications/queries/useUnreadNotificationsCount.js'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import { APP_NAV_ITEMS, APP_TAB_BAR_ICON_SIZE } from './appLayout.constants.js'
import UnreadBadge from './UnreadBadge.jsx'
import styles from './AppTabBar.module.css'

const AppTabBar = () => {
  const { t } = useTranslation('app')
  const unreadCount = useUnreadNotificationsCount()

  return (
    <nav aria-label={t('shell.navLabel')} className={styles.tabBar}>
      <ul className={styles.list}>
        {APP_NAV_ITEMS.map(({ to, Icon, labelKey, unreadLabelKey }) => {
          const badgeCount = unreadLabelKey ? unreadCount : 0

          return (
            <li key={to} className={styles.item}>
              <NavLink
                to={to}
                aria-label={badgeCount > 0 ? t(unreadLabelKey, { count: badgeCount }) : undefined}
                className={styles.link}
              >
                <span className={styles.icon}>
                  <Icon size={APP_TAB_BAR_ICON_SIZE} />
                  <UnreadBadge count={badgeCount} className={styles.badge} />
                </span>
                <span className={styles.label}>{t(labelKey)}</span>
              </NavLink>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}

export default AppTabBar
