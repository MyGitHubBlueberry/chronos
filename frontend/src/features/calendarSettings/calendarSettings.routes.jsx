import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import CalendarSettingsError from './components/CalendarSettingsError.jsx'
import { calendarSettingsLoader } from './loaders/calendarSettingsLoader.js'

export const calendarSettingsRoutes = [
  {
    path: ROUTES.calendarSettings,
    loader: calendarSettingsLoader,
    ErrorBoundary: CalendarSettingsError,
    lazy: { Component: lazyComponent(() => import('./pages/CalendarSettingsPage.jsx')) },
  },
]
