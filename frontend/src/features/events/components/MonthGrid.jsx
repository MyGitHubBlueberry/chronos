import { useRef, useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { WEEK_MIDDLE_DAY_INDEX, WEEK_STARTS_ON } from '../dates/dates.constants.js'
import { getIsoWeekNumber } from '../dates/getIsoWeekNumber.js'
import { getMonthWeeks } from '../dates/getMonthWeeks.js'
import { isSameDay } from '../dates/isSameDay.js'
import { isSameMonth } from '../dates/isSameMonth.js'
import { layoutMonthWeek } from '../dates/layoutMonthWeek.js'
import { monthGridTargetIndex } from '../dates/monthGridTargetIndex.js'
import { toDayKey } from '../dates/toDayKey.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { CALENDAR_GRID_KEYS, RTL_DIRECTION } from '../calendarView.constants.js'
import { MONTH_CELL_INDEX_ATTRIBUTE, MONTH_GRID_VISIBLE_SLOTS } from '../monthView.constants.js'
import MonthDayCell from './MonthDayCell.jsx'
import hidden from './visuallyHidden.module.css'
import styles from './MonthGrid.module.css'

const MonthGrid = ({
  month,
  today,
  selectedDay,
  events,
  displayContext,
  weekStartsOn = WEEK_STARTS_ON,
  onSelectDay,
  onOpenEvent,
  onCreateAt,
}) => {
  const { t } = useTranslation('events')
  const gridRef = useRef(null)
  const [activeDayKey, setActiveDayKey] = useState(null)
  const weeks = getMonthWeeks(month, weekStartsOn)
  const days = weeks.flat()
  const dayKeys = days.map(toDayKey)
  const weekLayouts = weeks.map((weekDays) => layoutMonthWeek(events, weekDays, MONTH_GRID_VISIBLE_SLOTS))
  const activeIndex = activeDayKey ? dayKeys.indexOf(activeDayKey) : -1
  const anchorIndex = [selectedDay, today]
    .filter(Boolean)
    .map((anchor) => days.findIndex((day) => isSameDay(day, anchor)))
    .find((index) => index >= 0)
  const tabStopIndex =
    activeIndex >= 0 ? activeIndex : (anchorIndex ?? days.findIndex((day) => isSameMonth(day, month)))

  const focusCell = (index) => {
    setActiveDayKey(dayKeys[index])
    gridRef.current?.querySelector(`[${MONTH_CELL_INDEX_ATTRIBUTE}="${index}"]`)?.focus()
  }

  const handleKeyDown = (event) => {
    const cell = event.target.closest(`[${MONTH_CELL_INDEX_ATTRIBUTE}]`)
    if (!cell) return

    const index = Number(cell.getAttribute(MONTH_CELL_INDEX_ATTRIBUTE))
    const isCellTarget = event.target === cell

    if (isCellTarget && (event.key === CALENDAR_GRID_KEYS.enter || event.key === CALENDAR_GRID_KEYS.space)) {
      event.preventDefault()
      onSelectDay(days[index])
      return
    }

    const isRtl = getComputedStyle(gridRef.current).direction === RTL_DIRECTION
    const target = monthGridTargetIndex(event, index, days.length, isRtl)
    if (target === null) return

    event.preventDefault()
    focusCell(target)
  }

  const handleFocus = (event) => {
    const cell = event.target.closest(`[${MONTH_CELL_INDEX_ATTRIBUTE}]`)
    if (cell) setActiveDayKey(dayKeys[Number(cell.getAttribute(MONTH_CELL_INDEX_ATTRIBUTE))])
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.contains(event.relatedTarget)) setActiveDayKey(null)
  }

  return (
    <div className={styles.root}>
      <div
        ref={gridRef}
        role="grid"
        aria-label={dateFormatters.month.format(month)}
        aria-readonly="true"
        className={styles.grid}
        onKeyDown={handleKeyDown}
        onFocus={handleFocus}
        onBlur={handleBlur}
      >
        <div role="row" className={styles.headerRow}>
          <span role="columnheader">
            <span className={hidden.visuallyHidden}>{t('monthView.weekColumn')}</span>
          </span>
          {weeks[0].map((day) => (
            <span key={toDayKey(day)} role="columnheader" className={styles.weekday}>
              <span className={styles.weekdayShort} aria-hidden="true">
                {dateFormatters.weekdayShort.format(day)}
              </span>
              <span className={styles.weekdayNarrow} aria-hidden="true">
                {dateFormatters.weekdayNarrow.format(day)}
              </span>
              <span className={hidden.visuallyHidden}>{dateFormatters.weekdayLong.format(day)}</span>
            </span>
          ))}
        </div>
        {weekLayouts.map((weekLayout, weekIndex) => {
          const weekNumber = getIsoWeekNumber(weeks[weekIndex][WEEK_MIDDLE_DAY_INDEX])

          return (
            <div key={toDayKey(weeks[weekIndex][0])} role="row" className={styles.row}>
              <span
                role="rowheader"
                className={styles.weekNumber}
                aria-label={t('calendarGrid.weekNumber', { number: weekNumber })}
              >
                <span aria-hidden="true">{weekNumber}</span>
              </span>
              {weekLayout.map((layout, dayIndex) => {
                const index = weekIndex * weekLayout.length + dayIndex

                return (
                  <MonthDayCell
                    key={toDayKey(layout.day)}
                    layout={layout}
                    index={index}
                    isOutside={!isSameMonth(layout.day, month)}
                    isToday={Boolean(today) && isSameDay(layout.day, today)}
                    isSelected={Boolean(selectedDay) && isSameDay(layout.day, selectedDay)}
                    isTabStop={index === tabStopIndex}
                    displayContext={displayContext}
                    onSelectDay={onSelectDay}
                    onOpenEvent={onOpenEvent}
                    onCreateAt={onCreateAt}
                  />
                )
              })}
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default MonthGrid
