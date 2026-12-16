import { useId } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Checkbox from '../../../shared/ui/Checkbox/Checkbox.jsx'
import { BellIcon, ICON_SIZES, RepeatIcon } from '../../../shared/ui/icons/index.js'
import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { TIMELINE_SHORT_EVENT_MINUTES } from '../dates/dates.constants.js'
import { EVENT_TYPES } from '../events.constants.js'
import { EVENT_ID_ATTRIBUTE, EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { formatEventAccessibleName } from '../format/formatEventAccessibleName.js'
import { formatEventTimeParts } from '../format/formatEventTimeParts.js'
import { allDayLaneStyle } from './allDayLaneStyle.js'
import { timelineBlockStyle } from './timelineBlockStyle.js'
import hidden from './visuallyHidden.module.css'
import doneText from './doneText.module.css'
import tone from './eventTone.module.css'
import styles from './TimelineEventBlock.module.css'

const TimelineEventBlock = ({
  event,
  segment,
  lane,
  category,
  color,
  isRecurring,
  canEdit,
  isToggleLocked,
  onOpen,
  onToggleDone,
  onPrepareToggle,
}) => {
  const { t } = useTranslation('events')
  const titleId = useId()
  const hintId = useId()
  const isTask = event.type === EVENT_TYPES.task
  const isReminder = event.type === EVENT_TYPES.reminder
  const prepareToggle = isTask && canEdit ? () => onPrepareToggle(event) : undefined
  const timeParts = formatEventTimeParts(event, t)
  const fullTime = (event.isAllDay ? timeParts.slice(1) : timeParts).join(` ${t('card.separator')} `)
  const style = {
    [TIMELINE_STYLE_PROPERTIES.eventColor]: color,
    ...timelineBlockStyle(segment),
    ...allDayLaneStyle(lane),
  }
  const blockClassName = clsx(
    styles.block,
    tone.tone,
    event.isDone && styles.done,
    segment ? styles.timed : styles.allDay,
    lane && styles.lane,
    segment && segment.height < TIMELINE_SHORT_EVENT_MINUTES && styles.short,
  )

  return (
    <li className={blockClassName} style={style} onPointerDown={prepareToggle} onFocus={prepareToggle}>
      <div className={styles.surface}>
        {isTask && (
          <Checkbox
            aria-labelledby={titleId}
            checked={event.isDone}
            disabled={!canEdit || isToggleLocked}
            className={styles.checkbox}
            onChange={(changeEvent) => onToggleDone(event, changeEvent.target.checked)}
          />
        )}
        <button
          type="button"
          className={styles.open}
          aria-label={formatEventAccessibleName(event, { category, isRecurring, includeDate: Boolean(lane) }, t)}
          aria-haspopup="dialog"
          aria-describedby={isTask && !canEdit ? hintId : undefined}
          {...{ [EVENT_KEY_ATTRIBUTE]: event.key, [EVENT_ID_ATTRIBUTE]: event.id }}
          onClick={() => onOpen(event)}
        >
          {isReminder && <BellIcon size={ICON_SIZES.small} className={styles.glyph} />}
          <span className={styles.text}>
            <span id={titleId} dir="auto" className={clsx(styles.title, event.isDone && doneText.done)}>
              {event.title}
            </span>
            {fullTime && (
              <span className={styles.time}>
                {segment && <bdi dir="ltr" className={styles.startTime}>{dateFormatters.time.format(event.start)}</bdi>}
                <bdi className={styles.fullTime}>{fullTime}</bdi>
                {isRecurring && <RepeatIcon size={ICON_SIZES.small} className={styles.repeat} />}
              </span>
            )}
          </span>
        </button>
      </div>
      {isTask && !canEdit && (
        <span id={hintId} className={hidden.visuallyHidden}>
          {t('card.cannotEdit')}
        </span>
      )}
    </li>
  )
}

export default TimelineEventBlock
