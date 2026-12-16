import { useTimeFormat } from '../../../shared/timeFormat/index.js'
import CalendarViewPage from './CalendarViewPage.jsx'

const CalendarViewRoute = () => {
  const { hourCycle } = useTimeFormat()

  return <CalendarViewPage key={hourCycle} />
}

export default CalendarViewRoute
