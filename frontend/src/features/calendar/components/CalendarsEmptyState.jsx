import { CALENDARS_EMPTY_HEADING_ID } from '../calendar.constants.js'
import styles from './CalendarsEmptyState.module.css'

const CalendarsEmptyState = ({ title, text, action }) => (
  <div className={styles.emptyState}>
    <h2 id={CALENDARS_EMPTY_HEADING_ID} tabIndex={-1} className={styles.title}>
      {title}
    </h2>
    {text && <p className={styles.text}>{text}</p>}
    {action && <div className={styles.action}>{action}</div>}
  </div>
)

export default CalendarsEmptyState
