import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Spinner from '../../../shared/ui/Spinner/Spinner.jsx'
import styles from './EventSearchLoading.module.css'

const EventSearchLoading = () => {
  const { t } = useTranslation('events')

  return (
    <p className={styles.loading}>
      <Spinner />
      {t('search.loading')}
    </p>
  )
}

export default EventSearchLoading
