import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { CheckIcon } from '../../../shared/ui/icons/index.js'
import { CALENDAR_COLORS } from '../calendar.constants.js'
import { CALENDAR_COLOR_CHECK_ICON } from './CalendarColorField.constants.js'
import styles from './CalendarColorField.module.css'

const CalendarColorField = ({ name, label, defaultValue, error, onChange }) => {
  const { t } = useTranslation('calendar')
  const labelId = useId()
  const errorId = useId()

  return (
    <div className={styles.field}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={error ? errorId : undefined}
        className={styles.swatches}
      >
        {CALENDAR_COLORS.map(({ value, nameKey }) => (
          <label key={value} className={styles.swatch} style={{ '--swatch-color': value }}>
            <input
              type="radio"
              name={name}
              value={value}
              defaultChecked={value === defaultValue}
              aria-label={t(nameKey)}
              onChange={onChange}
              className={styles.input}
            />
            <span className={styles.dot} aria-hidden="true">
              <CheckIcon className={styles.check} {...CALENDAR_COLOR_CHECK_ICON} />
            </span>
          </label>
        ))}
      </div>
      {error && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

export default CalendarColorField
