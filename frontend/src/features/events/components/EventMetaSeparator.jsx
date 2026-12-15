import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import hidden from './visuallyHidden.module.css'
import styles from './EventMetaSeparator.module.css'

const EventMetaSeparator = () => {
  const { t } = useTranslation('events')

  return (
    <>
      <span className={styles.separator} aria-hidden="true">
        {t('card.separator')}
      </span>
      <span className={hidden.visuallyHidden}>{t('card.listSeparator')}</span>
    </>
  )
}

export default EventMetaSeparator
