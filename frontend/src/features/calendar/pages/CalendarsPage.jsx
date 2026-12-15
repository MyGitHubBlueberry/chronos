import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Fab from '../../../shared/ui/Fab/Fab.jsx'
import styles from './CalendarsPage.module.css'

const CalendarsPage = () => {
  const { t } = useTranslation('calendar')

  return (
    <>
      <h1>{t('title')}</h1>
      <p>{t('comingSoon')}</p>
      <Fab label={t('newCalendar')} className={styles.fab} />
    </>
  )
}

export default CalendarsPage
