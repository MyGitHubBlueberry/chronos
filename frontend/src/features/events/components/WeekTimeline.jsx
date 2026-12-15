import { TIMELINE_STYLE_PROPERTIES, WEEK_TIMELINE_COLUMN_OPTIONS } from '../calendarView.constants.js'
import { initialTimelineMinutes } from '../dates/initialTimelineMinutes.js'
import { isAllDayLaneEvent } from '../dates/isAllDayLaneEvent.js'
import { isSameDay } from '../dates/isSameDay.js'
import { layoutAllDayLanes } from '../dates/layoutAllDayLanes.js'
import { layoutDayTimeline } from '../dates/layoutDayTimeline.js'
import { minutesIntoDay } from '../dates/minutesIntoDay.js'
import { toDayKey } from '../dates/toDayKey.js'
import { useTimelineColumnCap } from '../hooks/useTimelineColumnCap.js'
import { useTimelineInitialScroll } from '../hooks/useTimelineInitialScroll.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import TaskErrorToast from './TaskErrorToast.jsx'
import TimelineHours from './TimelineHours.jsx'
import WeekAllDayRow from './WeekAllDayRow.jsx'
import WeekDayColumn from './WeekDayColumn.jsx'
import WeekDayHeader from './WeekDayHeader.jsx'
import styles from './WeekTimeline.module.css'

const WeekTimeline = ({
  days,
  events,
  now,
  label,
  calendar,
  categories,
  sessionUserId,
  recurringIds,
  isToggleLocked,
  taskFailure,
  shouldReveal,
  onRevealed,
  onDismissFailure,
  onOpenEvent,
  onToggleDone,
  onPrepareToggle,
  onCreateAt,
}) => {
  const { areaRef, columnCap } = useTimelineColumnCap(WEEK_TIMELINE_COLUMN_OPTIONS)
  const categoriesById = new Map(categories.map((category) => [category.id, category]))
  const context = { calendar, categories, categoriesById, recurringIds, sessionUserId }
  const lanes = layoutAllDayLanes(events, days)
  const timedEvents = events.filter((event) => !isAllDayLaneEvent(event, days))
  const columns = days.map((day) => ({
    day,
    isToday: isSameDay(day, now),
    segments: layoutDayTimeline(timedEvents, day, { maxColumns: columnCap }),
  }))
  const { scrollerRef, canvasRef } = useTimelineInitialScroll({
    minutes: initialTimelineMinutes({
      isToday: columns.some((column) => column.isToday),
      now,
      segments: timedEvents
        .filter((event) => days.some((day) => isSameDay(event.start, day)))
        .map((event) => ({ top: minutesIntoDay(event.start) })),
    }),
    shouldReveal,
    onRevealed,
  })
  const failedEvent = taskFailure ? events.find((event) => event.key === taskFailure.eventKey) : null

  const blockProps = (event) => ({
    event,
    ...resolveEventDisplay(event, context),
    isToggleLocked,
    onOpen: () => onOpenEvent([event.key], false),
    onToggleDone,
    onPrepareToggle,
  })

  return (
    <div className={styles.week} style={{ [TIMELINE_STYLE_PROPERTIES.dayCount]: days.length }}>
      <div className={styles.head} aria-hidden="true">
        {days.map((day) => (
          <WeekDayHeader key={toDayKey(day)} day={day} isToday={isSameDay(day, now)} />
        ))}
      </div>
      {lanes.length > 0 && <WeekAllDayRow lanes={lanes} blockProps={blockProps} />}
      <div ref={scrollerRef} role="region" aria-label={label} tabIndex={0} className={styles.scroller}>
        <div ref={canvasRef} className={styles.canvas}>
          <TimelineHours />
          <div className={styles.columns}>
            {columns.map((column, index) => (
              <WeekDayColumn
                key={toDayKey(column.day)}
                {...column}
                now={now}
                listRef={index === 0 ? areaRef : undefined}
                blockProps={blockProps}
                onOpenGroup={(groupEvents) => onOpenEvent(groupEvents.map((event) => event.key), true)}
                onCreateAt={onCreateAt}
              />
            ))}
          </div>
        </div>
      </div>
      {failedEvent && (
        <TaskErrorToast title={failedEvent.title} errorKey={taskFailure.errorKey} onDismiss={onDismissFailure} />
      )}
    </div>
  )
}

export default WeekTimeline
