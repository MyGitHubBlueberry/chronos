import CalendarGridView from './CalendarGridView.jsx'
import YearGrid from './YearGrid.jsx'

const YearView = ({ headingId, heading, year, today, events, isLoading, isStale, errorKey, onRetry, onSelectMonth, onSelectDay }) => (
  <CalendarGridView
    headingId={headingId}
    heading={heading}
    hasEvents={events.length > 0}
    isLoading={isLoading}
    isStale={isStale}
    errorKey={errorKey}
    onRetry={onRetry}
  >
    <YearGrid year={year} today={today} events={events} onSelectMonth={onSelectMonth} onSelectDay={onSelectDay} />
  </CalendarGridView>
)

export default YearView
