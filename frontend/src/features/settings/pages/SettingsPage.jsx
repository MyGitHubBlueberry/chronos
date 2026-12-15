import { useTranslation } from '../../../shared/i18n/useTranslation.js'

const SettingsPage = () => {
  const { t } = useTranslation('settings')

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('comingSoon')}</p>
    </>
  )
}

export default SettingsPage
