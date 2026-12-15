import { createBrowserRouter, Navigate } from 'react-router'
import { authRoutes } from '../features/auth/auth.routes.jsx'
import { calendarRoutes } from '../features/calendar/calendar.routes.jsx'
import { notificationsRoutes } from '../features/notifications/notifications.routes.jsx'
import { settingsRoutes } from '../features/settings/settings.routes.jsx'
import { devRoutes } from '../dev/dev.routes.js'
import AppLayout from './layout/AppLayout.jsx'
import NotFoundPage from './NotFoundPage.jsx'
import { ROUTES } from './routes.constants.js'

export const router = createBrowserRouter([
  { path: ROUTES.root, element: <Navigate to={ROUTES.login} replace /> },
  ...authRoutes,
  { Component: AppLayout, children: [...calendarRoutes, ...notificationsRoutes, ...settingsRoutes] },
  ...devRoutes,
  { path: ROUTES.notFound, Component: NotFoundPage },
])
