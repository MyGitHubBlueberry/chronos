import { useRef, useState } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { WEEK_STRIP_KEYS } from '../calendarView.constants.js'
import { isSameDay } from '../dates/isSameDay.js'
import { toDayKey } from '../dates/toDayKey.js'
import { dateFormatters } from '../format/dateFormatters.js'
import marker from './dayMarker.module.css'
import styles from './WeekStrip.module.css'

const targetIndexFor = (key, index, lastIndex) => {
  const targets = {
    [WEEK_STRIP_KEYS.previous]: index - 1,
    [WEEK_STRIP_KEYS.next]: index + 1,
    [WEEK_STRIP_KEYS.first]: 0,
    [WEEK_STRIP_KEYS.last]: lastIndex,
  }
  const target = targets[key]

  return target === undefined ? null : Math.min(Math.max(target, 0), lastIndex)
}

const WeekStrip = ({ days, selectedDay, today, eventDayKeys, label, onSelectDay }) => {
  const { t } = useTranslation('events')
  const buttonRefs = useRef([])
  const [activeIndex, setActiveIndex] = useState(null)
  const selectedIndex = days.findIndex((day) => isSameDay(day, selectedDay))
  const tabStopIndex = activeIndex ?? selectedIndex

  const handleKeyDown = (event, index) => {
    const target = targetIndexFor(event.key, index, days.length - 1)
    if (target === null) return

    event.preventDefault()
    buttonRefs.current[target]?.focus()
  }

  const handleBlur = (event) => {
    if (!event.currentTarget.closest('ul').contains(event.relatedTarget)) setActiveIndex(null)
  }

  return (
    <ul role="list" aria-label={label} className={styles.strip}>
      {days.map((day, index) => {
        const isSelected = index === selectedIndex
        const fullDate = dateFormatters.dayFull.format(day)
        const hasEvents = eventDayKeys.has(toDayKey(day))
        const isToday = isSameDay(day, today)

        return (
          <li key={index} className={styles.item}>
            <button
              ref={(node) => {
                buttonRefs.current[index] = node
              }}
              type="button"
              className={styles.day}
              aria-pressed={isSelected}
              aria-current={isToday ? 'date' : undefined}
              aria-label={hasEvents ? t('week.dayWithEvents', { date: fullDate }) : fullDate}
              tabIndex={index === tabStopIndex ? 0 : -1}
              onClick={() => onSelectDay(day)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              onFocus={() => setActiveIndex(index)}
              onBlur={handleBlur}
            >
              <span className={styles.weekday}>{dateFormatters.weekdayShort.format(day)}</span>
              <span className={clsx(styles.number, marker.marker)} data-today={isToday} data-selected={isSelected}>
                {dateFormatters.dayNumber.format(day)}
              </span>
              <span className={styles.dot} data-visible={hasEvents} />
            </button>
          </li>
        )
      })}
    </ul>
  )
}

export default WeekStrip
