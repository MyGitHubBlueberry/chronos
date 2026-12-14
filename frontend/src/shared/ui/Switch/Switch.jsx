import { useId } from 'react'
import clsx from 'clsx'
import styles from './Switch.module.css'

const Switch = ({ label, id, disabled, className, ...props }) => {
  const generatedId = useId()
  const inputId = id ?? generatedId

  return (
    <label htmlFor={inputId} className={clsx(styles.row, disabled && styles.disabled, className)}>
      <span className={styles.label}>{label}</span>
      <span className={styles.control}>
        <input id={inputId} type="checkbox" role="switch" className={styles.input} disabled={disabled} {...props} />
        <span className={styles.track} aria-hidden="true">
          <span className={styles.knob} />
        </span>
      </span>
    </label>
  )
}

export default Switch
