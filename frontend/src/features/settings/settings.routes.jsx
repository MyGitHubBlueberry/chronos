import PageRouteError from '../../app/layout/PageRouteError.jsx'
import { ROUTES } from '../../app/routes.constants.js'
import { settingsLoader } from './loaders/settingsLoader.js'
import SettingsPage from './pages/SettingsPage.jsx'

export const settingsRoutes = [{ path: ROUTES.settings, loader: settingsLoader, Component: SettingsPage, ErrorBoundary: PageRouteError }]
