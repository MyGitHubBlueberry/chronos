import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { REPEAT_LABEL_KEYS } from '../forms/eventForm.constants.js'
import styles from './EventRepeatSummary.module.css'

const EventRepeatSummary = ({ value, summary }) => {
  const { t } = useTranslation('events')
  const labelId = useId()

  return (
    <div role="group" aria-labelledby={labelId} className={styles.summary}>
      <p className={styles.row}>
        <span id={labelId} className={styles.label}>
          {t('form.repeatLabel')}
        </span>
        <span className={styles.value}>{summary ?? t(REPEAT_LABEL_KEYS[value])}</span>
      </p>
      <p className={styles.hint}>{t('form.repeatLockedHint')}</p>
    </div>
  )
}

export default EventRepeatSummary
