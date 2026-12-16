import styles from './EventRepeatRow.module.css'

const EventRepeatRow = ({ label, controlId, error, errorId, children }) => (
  <div className={styles.field}>
    <div className={styles.row}>
      <label htmlFor={controlId} className={styles.label}>
        {label}
      </label>
      {children}
    </div>
    {error && (
      <p id={errorId} className={styles.error}>
        {error}
      </p>
    )}
  </div>
)

export default EventRepeatRow
