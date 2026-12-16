import { useId, useState } from 'react'
import clsx from 'clsx'
import IconButton from '../IconButton/IconButton.jsx'
import { ICON_BUTTON_SIZES } from '../IconButton/IconButton.constants.js'
import { EyeIcon, EyeSlashIcon } from '../icons/index.js'
import styles from './Input.module.css'

const Input = ({
  label,
  error,
  id,
  className,
  type = 'text',
  showPasswordLabel,
  hidePasswordLabel,
  'aria-describedby': describedBy,
  ...props
}) => {
  const generatedId = useId()
  const inputId = id ?? generatedId
  const errorId = `${inputId}-error`
  const hasError = Boolean(error)
  const isPassword = type === 'password'
  const [isRevealed, setIsRevealed] = useState(false)

  return (
    <div className={clsx(styles.field, className)}>
      {label && (
        <label htmlFor={inputId} className={styles.label}>
          {label}
        </label>
      )}
      <div className={styles.inputWrapper}>
        <input
          id={inputId}
          type={isPassword && isRevealed ? 'text' : type}
          className={clsx(styles.input, isPassword && styles.inputWithToggle)}
          aria-invalid={hasError || undefined}
          aria-describedby={clsx(describedBy, hasError && errorId) || undefined}
          {...props}
        />
        {isPassword && (
          <IconButton
            type="button"
            size={ICON_BUTTON_SIZES.sm}
            label={isRevealed ? hidePasswordLabel : showPasswordLabel}
            icon={isRevealed ? <EyeSlashIcon /> : <EyeIcon />}
            className={styles.toggle}
            onClick={() => setIsRevealed((revealed) => !revealed)}
          />
        )}
      </div>
      {hasError && (
        <p id={errorId} className={styles.error}>
          {error}
        </p>
      )}
    </div>
  )
}

export default Input
