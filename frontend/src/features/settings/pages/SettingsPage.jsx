import { useLoaderData } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import AccountSection from '../components/AccountSection.jsx'
import DisplaySection from '../components/DisplaySection.jsx'
import GeneralSection from '../components/GeneralSection.jsx'
import ProfileSection from '../components/ProfileSection.jsx'
import styles from './SettingsPage.module.css'

const SettingsPage = () => {
  const { t } = useTranslation('settings')
  const { user } = useLoaderData()

  return (
    <div className={styles.page}>
      <h1>{t('title')}</h1>
      <div className={styles.panel}>
        {user && <ProfileSection user={user} />}
        <DisplaySection />
        <GeneralSection user={user} />
        <AccountSection login={user?.login} />
      </div>
    </div>
  )
}

export default SettingsPage
