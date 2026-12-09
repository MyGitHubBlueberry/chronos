import { useTranslation } from '../../../shared/i18n/useTranslation.js'

const CalendarPage = () => {
  const { t } = useTranslation('calendar')

  return (
    <main>
      <h1>{t('title')}</h1>
      <p>{t('comingSoon')}</p>
    </main>
  )
}

export default CalendarPage
