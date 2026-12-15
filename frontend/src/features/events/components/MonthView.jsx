import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { dateFormatters } from '../format/dateFormatters.js'
import AgendaEventList from './AgendaEventList.jsx'
import CalendarGridView from './CalendarGridView.jsx'
import MonthGrid from './MonthGrid.jsx'
import styles from './MonthView.module.css'

const MonthView = ({
  headingId,
  heading,
  month,
  today,
  selectedDay,
  events,
  dayEvents,
  displayContext,
  isLoading,
  isStale,
  errorKey,
  taskFailure,
  onRetry,
  onSelectDay,
  onOpenEvent,
  onCreateAt,
  onToggleDone,
  onPrepareToggle,
}) => {
  const { t } = useTranslation('events')
  const { calendar, categories, sessionUserId, recurringIds } = displayContext

  const dayDetail = (
    <div className={styles.dayDetail}>
      <h3 className={styles.dayHeading}>{dateFormatters.dayFull.format(selectedDay)}</h3>
      {dayEvents.length > 0 ? (
        <AgendaEventList
          events={dayEvents}
          calendar={calendar}
          categories={categories}
          sessionUserId={sessionUserId}
          recurringIds={recurringIds}
          isToggleLocked={isStale}
          taskFailure={taskFailure}
          onOpenEvent={onOpenEvent}
          onToggleDone={onToggleDone}
          onPrepareToggle={onPrepareToggle}
        />
      ) : (
        <p className={styles.empty}>{t('agenda.countNone')}</p>
      )}
    </div>
  )

  return (
    <CalendarGridView
      headingId={headingId}
      heading={heading}
      hasEvents={events.length > 0}
      isLoading={isLoading}
      isStale={isStale}
      errorKey={errorKey}
      onRetry={onRetry}
      footer={dayDetail}
    >
      <MonthGrid
        month={month}
        today={today}
        selectedDay={selectedDay}
        events={events}
        displayContext={displayContext}
        onSelectDay={onSelectDay}
        onOpenEvent={onOpenEvent}
        onCreateAt={onCreateAt}
      />
    </CalendarGridView>
  )
}

export default MonthView
