import { useId } from 'react'
import clsx from 'clsx'
import { CheckIcon } from '../icons/index.js'
import {
  COLOR_SWATCH_CHECK_ICON,
  COLOR_SWATCH_COMPACT_ROWS,
  COLOR_SWATCH_EMPTY_VALUE,
  COLOR_SWATCH_ROOMY_COMPACT_COLUMNS,
} from './ColorSwatchField.constants.js'
import styles from './ColorSwatchField.module.css'

const ColorSwatchField = ({ label, options, value, onChange, name, error, describedBy, className }) => {
  const labelId = useId()
  const errorId = useId()
  const generatedName = useId()
  const compactColumns = Math.ceil(options.length / COLOR_SWATCH_COMPACT_ROWS)
  const columns = { '--swatch-columns': options.length, '--swatch-columns-compact': compactColumns }

  return (
    <div className={clsx(styles.field, className)}>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={labelId}
        aria-describedby={clsx(describedBy, error && errorId) || undefined}
        className={clsx(styles.swatches, compactColumns > COLOR_SWATCH_ROOMY_COMPACT_COLUMNS && styles.dense)}
        style={columns}
      >
        {options.map((option) => (
          <label
            key={option.value ?? COLOR_SWATCH_EMPTY_VALUE}
            className={styles.swatch}
            style={{ '--swatch-color': option.color ?? option.value }}
          >
            <input
              type="radio"
              name={name ?? generatedName}
              value={option.value ?? COLOR_SWATCH_EMPTY_VALUE}
              checked={option.value === value}
              onChange={() => onChange(option.value)}
              aria-label={option.label}
              aria-invalid={error ? true : undefined}
              className={styles.input}
            />
            <span className={clsx(styles.dot, option.isHollow && styles.hollow)} aria-hidden="true">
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
