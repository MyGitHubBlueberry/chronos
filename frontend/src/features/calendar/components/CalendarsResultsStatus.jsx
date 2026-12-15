import { CALENDARS_RESULTS_ANNOUNCE_DELAY_MS } from '../calendar.constants.js'
import { useDebouncedValue } from '../hooks/useDebouncedValue.js'
import styles from './CalendarsResultsStatus.module.css'

const CalendarsResultsStatus = ({ message }) => {
  const announcement = useDebouncedValue(message, CALENDARS_RESULTS_ANNOUNCE_DELAY_MS)

  return (
    <div role="status" className={styles.status}>
      {announcement}
    </div>
  )
}

export default CalendarsResultsStatus
