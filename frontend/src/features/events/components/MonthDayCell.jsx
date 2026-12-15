import clsx from 'clsx'
import { isolateLtr } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { FINE_POINTER_QUERY, TIMELINE_STYLE_PROPERTIES } from '../calendarView.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { MONTH_CELL_INDEX_ATTRIBUTE, MONTH_CHIP_KINDS, MONTH_GRID_INTERACTIVE_SELECTOR } from '../monthView.constants.js'
import { resolveEventDisplay } from '../viewModels/resolveEventDisplay.js'
import MonthEventChip from './MonthEventChip.jsx'
import marker from './dayMarker.module.css'
import styles from './MonthDayCell.module.css'

const MonthDayCell = ({
  layout,
  index,
  isOutside,
  isToday,
  isSelected,
  isTabStop,
  displayContext,
  onSelectDay,
  onOpenEvent,
  onCreateAt,
}) => {
  const { t } = useTranslation('events')
  const { day, events, slots, hiddenCount } = layout
  const fullDate = dateFormatters.dayFull.format(day)
  const eventCount = events.length
  const countLabel = eventCount === 0 ? t('agenda.countNone') : t('agenda.count', { count: eventCount })
  const displays = new Map(events.map((event) => [event.key, resolveEventDisplay(event, displayContext)]))
  const moreBadge = t('timeline.moreBadge', { count: hiddenCount })
  const visibleKeys = new Set(slots.filter(Boolean).map((piece) => piece.key))
  const hiddenKeys = events.filter((event) => !visibleKeys.has(event.key)).map((event) => event.key)

  const handleCellClick = (event) => {
    if (event.target.closest(MONTH_GRID_INTERACTIVE_SELECTOR)) return

    if (onCreateAt && window.matchMedia(FINE_POINTER_QUERY).matches) {
      onCreateAt(day)
      return
    }

    onSelectDay(day)
  }

  const handleDateClick = (event) => {
    event.stopPropagation()
    onSelectDay(day)
  }

  return (
    <div
      role="gridcell"
      className={styles.cell}
      tabIndex={isTabStop ? 0 : -1}
      aria-label={t('monthView.cellLabel', { date: fullDate, events: countLabel })}
      aria-selected={isSelected}
      aria-current={isToday ? 'date' : undefined}
      data-outside={isOutside}
      {...{ [MONTH_CELL_INDEX_ATTRIBUTE]: index }}
      onClick={handleCellClick}
    >
      <span className={styles.date} aria-hidden="true" onClick={handleDateClick}>
        <span className={clsx(styles.number, marker.marker)} data-today={isToday} data-selected={isSelected}>
          {dateFormatters.dayNumber.format(day)}
        </span>
      </span>
      {slots.length > 0 && (
        <div className={styles.slots}>
          {slots.map((piece, slot) =>
            piece ? (
              <MonthEventChip
                key={piece.key}
                piece={piece}
                {...displays.get(piece.key)}
                isTabStop={isTabStop}
                onOpen={onOpenEvent}
              />
            ) : (
              <span key={slot} className={styles.spacer} aria-hidden="true" />
            ),
          )}
        </div>
      )}
      {hiddenCount > 0 && (
        <button
          type="button"
          className={styles.more}
          tabIndex={isTabStop ? 0 : -1}
          aria-label={t('monthView.moreLabel', { count: hiddenCount, date: fullDate })}
          aria-haspopup={onOpenEvent ? 'dialog' : undefined}
          onClick={() => (onOpenEvent ? onOpenEvent(hiddenKeys, true) : onSelectDay(day))}
        >
          {t('timeline.more', { count: hiddenCount, badge: isolateLtr(moreBadge) })}
        </button>
      )}
      {eventCount > 0 && (
        <span className={styles.marks} aria-hidden="true">
          {slots.map((piece, slot) => (
            <span
              key={piece?.key ?? slot}
              className={styles.mark}
              style={piece ? { [TIMELINE_STYLE_PROPERTIES.eventColor]: displays.get(piece.key).color } : undefined}
              data-kind={piece?.kind ?? null}
              data-joins-start={piece?.kind === MONTH_CHIP_KINDS.bar && piece.joinsStart}
              data-continues-before={piece?.kind === MONTH_CHIP_KINDS.bar && piece.continuesBefore}
              data-continues-after={piece?.kind === MONTH_CHIP_KINDS.bar && piece.continuesAfter}
            />
          ))}
          {hiddenCount > 0 && <span className={styles.markMore}>{moreBadge}</span>}
        </span>
      )}
    </div>
  )
}

export default MonthDayCell
