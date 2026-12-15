import { useRef } from 'react'
import { Outlet } from 'react-router'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import AppHeader from './AppHeader.jsx'
import AppTabBar from './AppTabBar.jsx'
import { MAIN_CONTENT_ID } from './appLayout.constants.js'
import styles from './AppLayout.module.css'

const AppLayout = () => {
  const { t } = useTranslation('app')
  const mainRef = useRef(null)

  const handleSkipToContent = (event) => {
    event.preventDefault()
    mainRef.current?.focus()
  }

  return (
    <div className={styles.layout}>
      <a href={`#${MAIN_CONTENT_ID}`} className={styles.skipLink} onClick={handleSkipToContent}>
        {t('shell.skipToContent')}
      </a>
      <AppHeader />
      <main id={MAIN_CONTENT_ID} ref={mainRef} tabIndex={-1} className={styles.main}>
        <Outlet />
      </main>
      <AppTabBar />
    </div>
  )
}

export default AppLayout
