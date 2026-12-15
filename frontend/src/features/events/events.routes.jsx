import { ROUTES } from '../../app/routes.constants.js'
import CalendarViewError from './components/CalendarViewError.jsx'
import { calendarViewLoader } from './loaders/calendarViewLoader.js'
import { shouldRevalidateCalendarView } from './loaders/shouldRevalidateCalendarView.js'
import CalendarViewPage from './pages/CalendarViewPage.jsx'

export const eventsRoutes = [
  {
    path: ROUTES.calendar,
    loader: calendarViewLoader,
    shouldRevalidate: shouldRevalidateCalendarView,
    Component: CalendarViewPage,
    ErrorBoundary: CalendarViewError,
  },
]
