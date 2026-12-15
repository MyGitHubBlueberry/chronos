import { ROUTES } from '../../app/routes.constants.js'
import CalendarSettingsError from './components/CalendarSettingsError.jsx'
import { calendarSettingsLoader } from './loaders/calendarSettingsLoader.js'
import CalendarSettingsPage from './pages/CalendarSettingsPage.jsx'

export const calendarSettingsRoutes = [
  {
    path: ROUTES.calendarSettings,
    loader: calendarSettingsLoader,
    Component: CalendarSettingsPage,
    ErrorBoundary: CalendarSettingsError,
  },
]
