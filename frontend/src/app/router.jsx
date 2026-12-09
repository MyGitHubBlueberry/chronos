import { createBrowserRouter, Navigate } from 'react-router'
import { authRoutes } from '../features/auth/auth.routes.jsx'
import { calendarRoutes } from '../features/calendar/calendar.routes.jsx'
import { devRoutes } from '../dev/dev.routes.js'
import NotFoundPage from './NotFoundPage.jsx'
import { ROUTES } from './routes.constants.js'

export const router = createBrowserRouter([
  { path: ROUTES.root, element: <Navigate to={ROUTES.login} replace /> },
  ...authRoutes,
  ...calendarRoutes,
  ...devRoutes,
  { path: ROUTES.notFound, Component: NotFoundPage },
])
