import AppChunkLoadError from '../../app/layout/AppChunkLoadError.jsx'
import AppRouteError from '../../app/layout/AppRouteError.jsx'
import AuthRouteFallback from '../../app/layout/AuthRouteFallback.jsx'
import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import { welcomeLoader } from './loaders/welcomeLoader.js'

export const welcomeRoutes = [
  {
    path: ROUTES.welcome,
    HydrateFallback: AuthRouteFallback,
    ErrorBoundary: AppRouteError,
    loader: welcomeLoader,
    lazy: { Component: lazyComponent(() => import('./pages/WelcomePage.jsx'), { Fallback: AppChunkLoadError }) },
  },
]
