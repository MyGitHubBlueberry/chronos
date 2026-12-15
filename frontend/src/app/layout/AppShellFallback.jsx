import { useTranslation } from '../../shared/i18n/useTranslation.js'
import BrandLogo from '../../shared/ui/BrandLogo/BrandLogo.jsx'
import { MAIN_CONTENT_ID } from './appLayout.constants.js'
import headerStyles from './AppHeader.module.css'
import layoutStyles from './AppLayout.module.css'
import tabBarStyles from './AppTabBar.module.css'

const AppShellFallback = () => {
  const { t } = useTranslation('brand')

  return (
    <div className={layoutStyles.layout}>
      <header className={headerStyles.header}>
        <div className={headerStyles.nav}>
          <span className={headerStyles.brand}>
            <BrandLogo className={headerStyles.logo} />
            <span>{t('name')}</span>
          </span>
        </div>
      </header>
      <main id={MAIN_CONTENT_ID} aria-busy="true" className={layoutStyles.main} />
      <div className={tabBarStyles.tabBar} aria-hidden="true">
        <div className={tabBarStyles.list} />
      </div>
    </div>
  )
}

export default AppShellFallback
