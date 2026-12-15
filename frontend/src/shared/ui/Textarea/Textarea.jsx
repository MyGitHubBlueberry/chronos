import { useId } from 'react'
import clsx from 'clsx'
import { TEXTAREA_DEFAULT_ROWS } from './Textarea.constants.js'
import styles from './Textarea.module.css'

const Textarea = ({
  label,
  error,
  id,
  className,
  rows = TEXTAREA_DEFAULT_ROWS,
  'aria-describedby': describedBy,
  ...props
}) => {
  const generatedId = useId()
  const textareaId = id ?? generatedId
  const errorId = `${textareaId}-error`
  const hasError = Boolean(error)

  return (
    <div className={clsx(styles.field, className)}>
      {label && (
        <label htmlFor={textareaId} className={styles.label}>
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        rows={rows}
        className={styles.textarea}
        aria-invalid={hasError || undefined}
        aria-describedby={clsx(describedBy, hasError && errorId) || undefined}
        {...props}
      />
      {hasError && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

export default Textarea
