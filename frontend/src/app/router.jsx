import { createBrowserRouter } from 'react-router'
import { authRoutes } from '../features/auth/auth.routes.jsx'
import { calendarRoutes } from '../features/calendar/calendar.routes.jsx'
import { calendarSettingsRoutes } from '../features/calendarSettings/calendarSettings.routes.jsx'
import { eventsRoutes } from '../features/events/events.routes.jsx'
import { invitesRoutes } from '../features/invites/invites.routes.jsx'
import { notificationsRoutes } from '../features/notifications/notifications.routes.jsx'
import { settingsRoutes } from '../features/settings/settings.routes.jsx'
import { welcomeRoutes } from '../features/welcome/welcome.routes.jsx'
import { devRoutes } from '../dev/dev.routes.js'
import AppLayout from './layout/AppLayout.jsx'
import AppShellFallback from './layout/AppShellFallback.jsx'
import AppRouteError from './layout/AppRouteError.jsx'
import { requireSessionLoader } from './loaders/requireSessionLoader.js'
import { rootRedirectLoader } from './loaders/rootRedirectLoader.js'
import NotFoundPage from './NotFoundPage.jsx'
import { ROUTES } from './routes.constants.js'

export const router = createBrowserRouter([
  { path: ROUTES.root, element: null, loader: rootRedirectLoader },
  ...authRoutes,
  ...invitesRoutes,
  ...welcomeRoutes,
  {
    Component: AppLayout,
    ErrorBoundary: AppRouteError,
    HydrateFallback: AppShellFallback,
    loader: requireSessionLoader,
    shouldRevalidate: () => true,
    children: [...calendarRoutes, ...eventsRoutes, ...calendarSettingsRoutes, ...notificationsRoutes, ...settingsRoutes],
  },
  ...devRoutes,
  { path: ROUTES.notFound, Component: NotFoundPage },
])
