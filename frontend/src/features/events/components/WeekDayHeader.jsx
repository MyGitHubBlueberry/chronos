import clsx from 'clsx'
import { dateFormatters } from '../format/dateFormatters.js'
import marker from './dayMarker.module.css'
import styles from './WeekDayHeader.module.css'

const WeekDayHeader = ({ day, isToday }) => (
  <div className={clsx(styles.header, isToday && styles.today)}>
    <span className={styles.weekday}>{dateFormatters.weekdayShort.format(day)}</span>
    <span className={clsx(styles.number, marker.marker)} data-today={isToday}>
      {dateFormatters.dayNumber.format(day)}
    </span>
  </div>
)

export default WeekDayHeader
