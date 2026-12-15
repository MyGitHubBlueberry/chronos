import { NavLink } from 'react-router'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import BrandLogo from '../../shared/ui/BrandLogo/BrandLogo.jsx'
import IconButton from '../../shared/ui/IconButton/IconButton.jsx'
import { ROUTES } from '../routes.constants.js'
import { APP_HEADER_NAV_ITEMS, NOTIFICATIONS_PANEL_ID } from './appLayout.constants.js'
import NotificationsBellButton from './NotificationsBellButton.jsx'
import styles from './AppHeader.module.css'

const AppHeader = ({ bellRef, isPanelAvailable, isPanelOpen, onTogglePanel }) => {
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
          {APP_HEADER_NAV_ITEMS.map(({ to, Icon, labelKey, unreadLabelKey }) => (
            <li key={to}>
              {unreadLabelKey ? (
                <NotificationsBellButton
                  labelKey={labelKey}
                  unreadLabelKey={unreadLabelKey}
                  bellRef={bellRef}
                  panelId={NOTIFICATIONS_PANEL_ID}
                  isPanelAvailable={isPanelAvailable}
                  isPanelOpen={isPanelOpen}
                  onTogglePanel={onTogglePanel}
                />
              ) : (
                <IconButton as={NavLink} to={to} label={t(labelKey)} icon={<Icon />} />
              )}
            </li>
          ))}
        </ul>
      </nav>
    </header>
  )
}

export default AppHeader
