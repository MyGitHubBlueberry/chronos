import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { minutesIntoDay } from '../dates/minutesIntoDay.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { toSlotClickHandler } from '../hooks/toSlotClickHandler.js'
import TimelineEventBlock from './TimelineEventBlock.jsx'
import TimelineMoreBlock from './TimelineMoreBlock.jsx'
import nowLine from './nowLine.module.css'
import styles from './WeekDayColumn.module.css'

const WeekDayColumn = ({ day, segments, isToday, now, listRef, blockProps, onOpenGroup, onCreateAt }) => {
  const { t } = useTranslation('events')
  const dayLabel = dateFormatters.dayFull.format(day)

  return (
    <div className={clsx(styles.column, isToday && styles.today)}>
      <ol
        ref={listRef}
        role="list"
        aria-label={isToday ? t('agenda.todayHeading', { date: dayLabel }) : dayLabel}
        className={styles.events}
        onClick={toSlotClickHandler(day, onCreateAt)}
      >
        {segments.map((segment) =>
          segment.events ? (
            <TimelineMoreBlock key={segment.key} segment={segment} onOpen={() => onOpenGroup(segment.events)} />
          ) : (
            <TimelineEventBlock key={segment.key} segment={segment} {...blockProps(segment.event)} />
          ),
        )}
      </ol>
      {isToday && (
        <div className={clsx(nowLine.now, styles.now)} style={{ [TIMELINE_STYLE_PROPERTIES.now]: minutesIntoDay(now) }} aria-hidden="true" />
      )}
    </div>
  )
}

export default WeekDayColumn
