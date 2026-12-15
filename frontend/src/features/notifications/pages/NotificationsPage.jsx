import { useTranslation } from '../../../shared/i18n/useTranslation.js'

const NotificationsPage = () => {
  const { t } = useTranslation('notifications')

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('comingSoon')}</p>
    </>
  )
}

export default NotificationsPage
