import AppChunkLoadError from '../../app/layout/AppChunkLoadError.jsx'
import AppRouteError from '../../app/layout/AppRouteError.jsx'
import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import InvitePending from './components/InvitePending.jsx'

export const invitesRoutes = [
  {
    path: ROUTES.invite,
    HydrateFallback: InvitePending,
    ErrorBoundary: AppRouteError,
    lazy: { Component: lazyComponent(() => import('./pages/InvitePage.jsx'), { Fallback: AppChunkLoadError }) },
  },
]
