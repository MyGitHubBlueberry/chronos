import { useId } from 'react'
import CalendarCard from './CalendarCard.jsx'
import styles from './CalendarSection.module.css'

const CalendarSection = ({ title, calendars, onToggleFavorite, onToggleHidden }) => {
  const headingId = useId()

  return (
    <section aria-labelledby={headingId} className={styles.section}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      <ul role="list" className={styles.grid}>
        {calendars.map((calendar) => (
          <li key={calendar.id} className={styles.item}>
            <CalendarCard calendar={calendar} onToggleFavorite={onToggleFavorite} onToggleHidden={onToggleHidden} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default CalendarSection
