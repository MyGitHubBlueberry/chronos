import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { BellIcon } from '../../../shared/ui/icons/index.js'
import { TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { EVENT_TYPES } from '../events.constants.js'
import { EVENT_ID_ATTRIBUTE, EVENT_KEY_ATTRIBUTE } from '../forms/eventForm.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { formatEventAccessibleName } from '../format/formatEventAccessibleName.js'
import { MONTH_CHIP_ICON_SIZE, MONTH_CHIP_KINDS, MONTH_GRID_STYLE_PROPERTIES } from '../monthView.constants.js'
import doneText from './doneText.module.css'
import styles from './MonthEventChip.module.css'

const MonthEventChip = ({ piece, color, category, isRecurring, isTabStop, onOpen }) => {
  const { t } = useTranslation('events')
  const { event } = piece
  const isBar = piece.kind === MONTH_CHIP_KINDS.bar
  const style = { [TIMELINE_STYLE_PROPERTIES.eventColor]: color, [MONTH_GRID_STYLE_PROPERTIES.span]: piece.span }

  return (
    <button
      type="button"
      className={clsx(styles.chip, isBar ? styles.bar : styles.timed, event.isDone && styles.done)}
      style={style}
      tabIndex={isTabStop ? 0 : -1}
      aria-label={formatEventAccessibleName(event, { category, isRecurring }, t)}
      aria-haspopup="dialog"
      data-joins-start={piece.joinsStart}
      data-continues-before={piece.continuesBefore}
      data-continues-after={piece.continuesAfter}
      {...{ [EVENT_KEY_ATTRIBUTE]: event.key, [EVENT_ID_ATTRIBUTE]: event.id }}
      onClick={() => onOpen([event.key], false)}
    >
      {isBar ? (
        piece.showsLabel && (
          <span dir="auto" className={clsx(styles.label, event.isDone && doneText.done)}>
            {event.title}
          </span>
        )
      ) : (
        <>
          {event.type === EVENT_TYPES.reminder ? (
            <BellIcon size={MONTH_CHIP_ICON_SIZE} className={styles.bell} />
          ) : (
            <span className={styles.marker} data-type={event.type} aria-hidden="true" />
          )}
          {piece.startsOnDay && (
            <bdi dir="ltr" className={styles.time}>
              {dateFormatters.time.format(event.start)}
            </bdi>
          )}
          <span dir="auto" className={clsx(styles.title, event.isDone && doneText.done)}>
            {event.title}
          </span>
        </>
      )}
    </button>
  )
}

export default MonthEventChip
