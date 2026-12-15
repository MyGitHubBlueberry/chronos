import PageRouteError from '../../app/layout/PageRouteError.jsx'
import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import { notificationsLoader } from './loaders/notificationsLoader.js'

export const notificationsRoutes = [
  {
    path: ROUTES.notifications,
    loader: notificationsLoader,
    ErrorBoundary: PageRouteError,
    lazy: { Component: lazyComponent(() => import('./pages/NotificationsPage.jsx')) },
  },
]
