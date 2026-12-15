import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { initialTimelineMinutes } from '../dates/initialTimelineMinutes.js'
import { isSameDay } from '../dates/isSameDay.js'
import { isTimelineAllDay, layoutDayTimeline } from '../dates/layoutDayTimeline.js'
import { minutesIntoDay } from '../dates/minutesIntoDay.js'
import { useTimelineColumnCap } from '../hooks/useTimelineColumnCap.js'
import { toSlotClickHandler } from '../hooks/toSlotClickHandler.js'
import { useTimelineInitialScroll } from '../hooks/useTimelineInitialScroll.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import TaskErrorToast from './TaskErrorToast.jsx'
import TimelineEventBlock from './TimelineEventBlock.jsx'
import TimelineHours from './TimelineHours.jsx'
import TimelineMoreBlock from './TimelineMoreBlock.jsx'
import nowLine from './nowLine.module.css'
import styles from './DayTimeline.module.css'

const DayTimeline = ({
  events,
  day,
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
  const { t } = useTranslation('events')
  const allDayLabelId = useId()
  const { areaRef, columnCap } = useTimelineColumnCap()
  const categoriesById = new Map(categories.map((category) => [category.id, category]))
  const context = { calendar, categories, categoriesById, recurringIds, sessionUserId }
  const allDayEvents = events.filter((event) => isTimelineAllDay(event, day))
  const segments = layoutDayTimeline(events, day, { maxColumns: columnCap })
  const isToday = isSameDay(day, now)
  const { scrollerRef, canvasRef } = useTimelineInitialScroll({
    minutes: initialTimelineMinutes({ isToday, now, segments }),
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
    <div className={styles.timeline}>
      {allDayEvents.length > 0 && (
        <div className={styles.allDay}>
          <p id={allDayLabelId} className={styles.allDayLabel}>
            {t('card.allDay')}
          </p>
          <ul role="list" aria-labelledby={allDayLabelId} className={styles.allDayList}>
            {allDayEvents.map((event) => (
              <TimelineEventBlock key={event.key} {...blockProps(event)} />
            ))}
          </ul>
        </div>
      )}
      <div
        ref={scrollerRef}
        role="region"
        aria-label={t('timeline.label', { date: label })}
        tabIndex={0}
        className={styles.scroller}
      >
        <div ref={canvasRef} className={styles.canvas}>
          <TimelineHours />
          <ol ref={areaRef} role="list" className={styles.events} onClick={toSlotClickHandler(day, onCreateAt)}>
            {segments.map((segment) =>
              segment.events ? (
                <TimelineMoreBlock
                  key={segment.key}
                  segment={segment}
                  onOpen={() => onOpenEvent(segment.events.map((event) => event.key), true)}
                />
              ) : (
                <TimelineEventBlock key={segment.key} segment={segment} {...blockProps(segment.event)} />
              ),
            )}
          </ol>
          {isToday && (
            <div
              className={clsx(nowLine.now, styles.now)}
              style={{ [TIMELINE_STYLE_PROPERTIES.now]: minutesIntoDay(now) }}
              aria-hidden="true"
            />
          )}
        </div>
      </div>
      {failedEvent && (
        <TaskErrorToast title={failedEvent.title} errorKey={taskFailure.errorKey} onDismiss={onDismissFailure} />
      )}
    </div>
  )
}

export default DayTimeline
