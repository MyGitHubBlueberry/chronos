import { ROUTES } from '../../app/routes.constants.js'
import CalendarsRouteError from './components/CalendarsRouteError.jsx'
import { calendarsLoader } from './loaders/calendarsLoader.js'
import { shouldRevalidateCalendars } from './loaders/shouldRevalidateCalendars.js'
import CalendarsPage from './pages/CalendarsPage.jsx'

export const calendarRoutes = [
  {
    path: ROUTES.calendars,
    loader: calendarsLoader,
    shouldRevalidate: shouldRevalidateCalendars,
    Component: CalendarsPage,
    ErrorBoundary: CalendarsRouteError,
  },
]
