import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { ChevronDownIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { EVENT_FORM_FIELDS, REPEAT_LABEL_KEYS, REPEAT_OPTIONS } from '../forms/eventForm.constants.js'
import styles from './EventRepeatField.module.css'

const EventRepeatField = ({ value, hints, onChange }) => {
  const { t } = useTranslation('events')
  const selectId = useId()
  const hintId = useId()

  return (
    <div className={styles.field}>
      <label htmlFor={selectId} className={styles.label}>
        {t('form.repeatLabel')}
      </label>
      <div className={styles.control}>
        <select
          id={selectId}
          name={EVENT_FORM_FIELDS.repeat}
          value={value}
          className={styles.select}
          aria-describedby={hints.length > 0 ? hintId : undefined}
          onChange={(event) => onChange(event.target.value)}
        >
          {REPEAT_OPTIONS.map((option) => (
            <option key={option} value={option}>
              {t(REPEAT_LABEL_KEYS[option])}
            </option>
          ))}
        </select>
        <ChevronDownIcon size={ICON_SIZES.small} className={styles.chevron} />
      </div>
      {hints.length > 0 && (
        <div id={hintId} className={styles.hints}>
          {hints.map((hint) => (
            <p key={hint} className={styles.hint}>
              {hint}
            </p>
          ))}
        </div>
      )}
    </div>
  )
}

export default EventRepeatField
