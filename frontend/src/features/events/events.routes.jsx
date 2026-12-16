import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import CalendarViewError from './components/CalendarViewError.jsx'
import EventArrivalLayout from './components/EventArrivalLayout.jsx'
import { calendarViewLoader } from './loaders/calendarViewLoader.js'
import { newEventLoader } from './loaders/newEventLoader.js'
import { shouldRevalidateCalendarView } from './loaders/shouldRevalidateCalendarView.js'

export const eventsRoutes = [
  {
    Component: EventArrivalLayout,
    children: [
      {
        path: ROUTES.calendar,
        loader: calendarViewLoader,
        shouldRevalidate: shouldRevalidateCalendarView,
        ErrorBoundary: CalendarViewError,
        lazy: { Component: lazyComponent(() => import('./pages/CalendarViewRoute.jsx')) },
      },
      {
        path: ROUTES.newEvent,
        loader: newEventLoader,
        ErrorBoundary: CalendarViewError,
        lazy: { Component: lazyComponent(() => import('./pages/NewEventPage.jsx')) },
      },
    ],
  },
]
