import { useRef } from 'react'
import clsx from 'clsx'
import { Outlet } from 'react-router'
import NotificationsPanel from '../../features/notifications/components/NotificationsPanel.jsx'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import AppHeader from './AppHeader.jsx'
import AppTabBar from './AppTabBar.jsx'
import { MAIN_CONTENT_ID, NOTIFICATIONS_PANEL_ID } from './appLayout.constants.js'
import { useNotificationsPanel } from './useNotificationsPanel.js'
import styles from './AppLayout.module.css'

const AppLayout = () => {
  const { t } = useTranslation('app')
  const mainRef = useRef(null)
  const { isOpen, isAvailable, bellRef, panelRef, toggle, closeAndFocusMain, closeAndFocusBell } = useNotificationsPanel({
    mainRef,
  })

  const handleSkipToContent = (event) => {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <div className={clsx(styles.layout, isOpen && styles.panelOpen)}>
      <a href={`#${MAIN_CONTENT_ID}`} className={styles.skipLink} onClick={handleSkipToContent}>
        {t('shell.skipToContent')}
      </a>
      <AppHeader bellRef={bellRef} isPanelAvailable={isAvailable} isPanelOpen={isOpen} onTogglePanel={toggle} />
      {isAvailable && (
        <NotificationsPanel
          id={NOTIFICATIONS_PANEL_ID}
          open={isOpen}
          panelRef={panelRef}
          onClose={closeAndFocusBell}
          onNavigate={closeAndFocusMain}
        />
      )}
      <main id={MAIN_CONTENT_ID} ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <AppTabBar />
    </div>
  )
}

export default AppLayout
