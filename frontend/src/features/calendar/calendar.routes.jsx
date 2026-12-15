import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import CalendarsRouteError from './components/CalendarsRouteError.jsx'
import { calendarsLoader } from './loaders/calendarsLoader.js'
import { shouldRevalidateCalendars } from './loaders/shouldRevalidateCalendars.js'

export const calendarRoutes = [
  {
    path: ROUTES.calendars,
    loader: calendarsLoader,
    shouldRevalidate: shouldRevalidateCalendars,
    ErrorBoundary: CalendarsRouteError,
    lazy: { Component: lazyComponent(() => import('./pages/CalendarsPage.jsx')) },
  },
]
