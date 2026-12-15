import { useId, useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { WEEK_MIDDLE_DAY_INDEX } from '../dates/dates.constants.js'
import { getIsoWeekNumber } from '../dates/getIsoWeekNumber.js'
import { getMonthWeeks } from '../dates/getMonthWeeks.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { targetDayInMonth } from '../dates/targetDayInMonth.js'
import { toDayKey } from '../dates/toDayKey.js'
import { RTL_DIRECTION } from '../calendarView.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import YearDay from './YearDay.jsx'
import hidden from './visuallyHidden.module.css'
import styles from './YearMonth.module.css'

const YearMonth = ({ year, monthIndex, todayKey, counts, weekStartsOn, showWeekNumbers, onSelectMonth, onSelectDay }) => {
  const { t } = useTranslation('events')
  const headingId = useId()
  const buttonRefs = useRef([])
  const [activeDate, setActiveDate] = useState(null)
  const monthStart = new Date(year, monthIndex, 1)
  const weeks = getMonthWeeks(monthStart, weekStartsOn)
  const today = parseDayKey(todayKey)
  const isCurrentMonth = today?.getFullYear() === year && today.getMonth() === monthIndex
  const tabStopDate = activeDate ?? (isCurrentMonth ? today.getDate() : 1)

  const handleKeyDown = (event, day) => {
    if (event.altKey || event.ctrlKey || event.metaKey) return

    const isRtl = getComputedStyle(event.currentTarget).direction === RTL_DIRECTION
    const target = targetDayInMonth(event.key, day, { isRtl, weekStartsOn })
    if (!target) return

    event.preventDefault()
    buttonRefs.current[target.getDate()]?.focus()
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setActiveDate(null)
  }

  return (
    <section aria-labelledby={headingId} className={styles.month}>
      <h3 id={headingId} className={styles.heading}>
        <button
          type="button"
          className={styles.monthButton}
          data-current={isCurrentMonth}
          aria-label={dateFormatters.month.format(monthStart)}
          onClick={() => onSelectMonth(monthStart)}
        >
          {dateFormatters.monthName.format(monthStart)}
        </button>
      </h3>
      <table className={styles.table} aria-labelledby={headingId} onBlur={handleBlur}>
        <thead>
          <tr>
            {showWeekNumbers && <th scope="col" className={styles.weekNumber} />}
            {weeks[0].map((day) => (
              <th key={day.getDay()} scope="col" className={styles.weekday}>
                <span aria-hidden="true">{dateFormatters.weekdayNarrow.format(day)}</span>
                <span className={hidden.visuallyHidden}>{dateFormatters.weekdayLong.format(day)}</span>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {weeks.map((week) => {
            const weekNumber = getIsoWeekNumber(week[WEEK_MIDDLE_DAY_INDEX])

            return (
              <tr key={toDayKey(week[0])}>
                {showWeekNumbers && (
                  <th scope="row" className={styles.weekNumber}>
                    <span aria-hidden="true">{weekNumber}</span>
                    <span className={hidden.visuallyHidden}>{t('calendarGrid.weekNumber', { number: weekNumber })}</span>
                  </th>
                )}
                {week.map((day) => {
                  const dayKey = toDayKey(day)

                  return day.getMonth() === monthIndex ? (
                    <YearDay
                      key={dayKey}
                      day={day}
                      count={counts.get(dayKey) ?? 0}
                      isToday={dayKey === todayKey}
                      isTabStop={day.getDate() === tabStopDate}
                      buttonRef={(node) => {
                        buttonRefs.current[day.getDate()] = node
                      }}
                      onSelect={onSelectDay}
                      onKeyDown={handleKeyDown}
                      onFocus={() => setActiveDate(day.getDate())}
                    />
                  ) : (
                    <td key={dayKey} className={styles.blank} />
                  )
                })}
              </tr>
            )
          })}
        </tbody>
      </table>
    </section>
  )
}

export default YearMonth
