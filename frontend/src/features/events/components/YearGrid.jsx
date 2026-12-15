import { countEventsByDay } from '../dates/countEventsByDay.js'
import { WEEK_STARTS_ON } from '../dates/dates.constants.js'
import { toDayKey } from '../dates/toDayKey.js'
import YearMonth from './YearMonth.jsx'
import { YEAR_MONTH_INDEXES } from '../yearView.constants.js'
import styles from './YearGrid.module.css'

const YearGrid = ({ year, today, events, weekStartsOn = WEEK_STARTS_ON, showWeekNumbers = false, onSelectMonth, onSelectDay }) => {
  const counts = countEventsByDay(events, new Date(year, 0, 1), new Date(year + 1, 0, 1))
  const todayKey = toDayKey(today)

  return (
    <div className={styles.year}>
      <div className={styles.grid}>
        {YEAR_MONTH_INDEXES.map((monthIndex) => (
          <YearMonth
            key={monthIndex}
            year={year}
            monthIndex={monthIndex}
            todayKey={todayKey}
            counts={counts}
            weekStartsOn={weekStartsOn}
            showWeekNumbers={showWeekNumbers}
            onSelectMonth={onSelectMonth}
            onSelectDay={onSelectDay}
          />
        ))}
      </div>
    </div>
  )
}

export default YearGrid
