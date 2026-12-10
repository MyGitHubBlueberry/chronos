import { useId } from 'react'
import clsx from 'clsx'
import styles from './Input.module.css'

const Input = ({ label, error, id, className, type = 'text', 'aria-describedby': describedBy, ...props }) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const hasError = Boolean(error)

  return (
    <div className={clsx(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        className={styles.input}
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

export default Input
