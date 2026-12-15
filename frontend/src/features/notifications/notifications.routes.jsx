import PageRouteError from '../../app/layout/PageRouteError.jsx'
import { ROUTES } from '../../app/routes.constants.js'
import { notificationsLoader } from './loaders/notificationsLoader.js'
import NotificationsPage from './pages/NotificationsPage.jsx'

export const notificationsRoutes = [{ path: ROUTES.notifications, loader: notificationsLoader, Component: NotificationsPage, ErrorBoundary: PageRouteError }]
