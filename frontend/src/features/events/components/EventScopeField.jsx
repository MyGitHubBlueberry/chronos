import { useId } from 'react'
import styles from './EventScopeField.module.css'

const EventScopeField = ({ legend, options, value, onChange, disabled = false }) => {
  const name = useId()

  return (
    <fieldset className={styles.fieldset} disabled={disabled}>
      <legend className={styles.legend}>{legend}</legend>
      <div className={styles.options}>
        {options.map((option) => {
          const inputId = `${name}-${option.value}`
          const hintId = `${inputId}-hint`

          return (
            <div key={option.value} className={styles.option}>
              <input
                id={inputId}
                type="radio"
                name={name}
                value={option.value}
                checked={option.value === value}
                className={styles.radio}
                aria-describedby={option.hint ? hintId : undefined}
                onChange={() => onChange(option.value)}
              />
              <label htmlFor={inputId} className={styles.label}>
                {option.label}
              </label>
              {option.hint && (
                <p id={hintId} className={styles.hint}>
                  {option.hint}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </fieldset>
  )
}

export default EventScopeField
