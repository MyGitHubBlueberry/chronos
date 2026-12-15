import { HOURS_PER_DAY, MS_PER_HOUR } from '../dates/dates.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import styles from './TimelineHours.module.css'

const TimelineHours = () => (
  <ol className={styles.hours} aria-hidden="true">
    {Array.from({ length: HOURS_PER_DAY }, (_, hour) => (
      <li key={hour} className={styles.hour}>
        <span className={styles.label}>
          <bdi>{dateFormatters.hour.format(new Date(hour * MS_PER_HOUR))}</bdi>
        </span>
      </li>
    ))}
  </ol>
)

export default TimelineHours
