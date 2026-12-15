import { createBrowserRouter } from 'react-router'
import { authRoutes } from '../features/auth/auth.routes.jsx'
import { calendarRoutes } from '../features/calendar/calendar.routes.jsx'
import { inviteRoutes } from '../features/invite/invite.routes.jsx'
import { notificationsRoutes } from '../features/notifications/notifications.routes.jsx'
import { settingsRoutes } from '../features/settings/settings.routes.jsx'
import { devRoutes } from '../dev/dev.routes.js'
import AppLayout from './layout/AppLayout.jsx'
import { requireSessionLoader } from './loaders/requireSessionLoader.js'
import { rootRedirectLoader } from './loaders/rootRedirectLoader.js'
import NotFoundPage from './NotFoundPage.jsx'
import { ROUTES } from './routes.constants.js'

export const router = createBrowserRouter([
  { path: ROUTES.root, loader: rootRedirectLoader },
  ...authRoutes,
  ...inviteRoutes,
  {
    Component: AppLayout,
    loader: requireSessionLoader,
    shouldRevalidate: () => true,
    children: [...calendarRoutes, ...notificationsRoutes, ...settingsRoutes],
  },
  ...devRoutes,
  { path: ROUTES.notFound, Component: NotFoundPage },
])
