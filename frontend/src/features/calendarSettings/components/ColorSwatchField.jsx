import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { CheckIcon } from '../../../shared/ui/icons/index.js'
import { SETTINGS_COLORS } from '../calendarSettingsView.constants.js'
import { COLOR_SWATCH_CHECK_ICON } from './ColorSwatchField.constants.js'
import styles from './ColorSwatchField.module.css'

const ColorSwatchField = ({ label, value, onChange, name, error, describedBy, className }) => {
  const { t } = useTranslation('calendarSettings')
  const labelId = useId()
  const errorId = useId()
  const generatedName = useId()

  return (
    <div className={clsx(styles.field, className)}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={clsx(describedBy, error && errorId) || undefined}
        className={styles.swatches}
      >
        {SETTINGS_COLORS.map(({ value: color, nameKey }) => (
          <label key={color} className={styles.swatch} style={{ '--swatch-color': color }}>
            <input
              type="radio"
              name={name ?? generatedName}
              value={color}
              checked={color === value}
              onChange={() => onChange(color)}
              aria-label={t(nameKey)}
              className={styles.input}
            />
            <span className={styles.dot} aria-hidden="true">
              <CheckIcon className={styles.check} {...COLOR_SWATCH_CHECK_ICON} />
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

export default ColorSwatchField
