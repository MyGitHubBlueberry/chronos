import { useId } from 'react'
import clsx from 'clsx'
import { CheckIcon } from '../icons/index.js'
import { CHECKBOX_ICON } from './Checkbox.constants.js'
import styles from './Checkbox.module.css'

const Checkbox = ({
  label,
  description,
  id,
  disabled,
  className,
  'aria-labelledby': labelledBy,
  'aria-describedby': describedBy,
  ...props
}) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const labelId = `${inputId}-label`
  const descriptionId = `${inputId}-description`

  return (
    <label htmlFor={inputId} className={clsx(styles.row, disabled && styles.disabled, className)}>
      <span className={styles.control}>
        <input
          id={inputId}
          type="checkbox"
          className={styles.input}
          disabled={disabled}
          aria-labelledby={labelledBy ?? labelId}
          aria-describedby={clsx(describedBy, description && descriptionId) || undefined}
          {...props}
        />
        <span className={styles.box} aria-hidden="true">
          <CheckIcon className={styles.check} size={CHECKBOX_ICON.size} strokeWidth={CHECKBOX_ICON.strokeWidth} />
        </span>
      </span>
      <span id={labelId} className={styles.label}>
        {label}
      </span>
      {description && (
        <span id={descriptionId} className={styles.description}>
          {description}
        </span>
      )}
    </label>
  )
}

export default Checkbox
