import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import TimelineEventBlock from './TimelineEventBlock.jsx'
import styles from './WeekAllDayRow.module.css'

const WeekAllDayRow = ({ lanes, blockProps }) => {
  const { t } = useTranslation('events')
  const labelId = useId()

  return (
    <div className={styles.row}>
      <p id={labelId} className={styles.label}>
        {t('card.allDay')}
      </p>
      <ul role="list" aria-labelledby={labelId} className={styles.lanes}>
        {lanes.map((lane) => (
          <TimelineEventBlock key={lane.key} lane={lane} {...blockProps(lane.event)} />
        ))}
      </ul>
    </div>
  )
}

export default WeekAllDayRow
