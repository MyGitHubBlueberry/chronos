import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import CalendarViewError from './components/CalendarViewError.jsx'
import { calendarViewLoader } from './loaders/calendarViewLoader.js'
import { shouldRevalidateCalendarView } from './loaders/shouldRevalidateCalendarView.js'

export const eventsRoutes = [
  {
    path: ROUTES.calendar,
    loader: calendarViewLoader,
    shouldRevalidate: shouldRevalidateCalendarView,
    ErrorBoundary: CalendarViewError,
    lazy: { Component: lazyComponent(() => import('./pages/CalendarViewPage.jsx')) },
  },
]
