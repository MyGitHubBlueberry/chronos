import { useLoaderData } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AccountSection from '../components/AccountSection.jsx'
import DisplaySection from '../components/DisplaySection.jsx'
import LogoutGroup from '../components/LogoutGroup.jsx'
import styles from './SettingsPage.module.css'

const SettingsPage = () => {
  const { t } = useTranslation('settings')
  const { user } = useLoaderData()

  return (
    <div className={styles.page}>
      <h1>{t('title')}</h1>
      {user && <AccountSection user={user} />}
      <DisplaySection />
      <LogoutGroup />
    </div>
  )
}

export default SettingsPage
