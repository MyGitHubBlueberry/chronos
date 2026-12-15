import PageRouteError from '../../app/layout/PageRouteError.jsx'
import { lazyComponent } from '../../app/routing/lazyComponent.js'
import { ROUTES } from '../../app/routes.constants.js'
import { settingsLoader } from './loaders/settingsLoader.js'

export const settingsRoutes = [
  {
    path: ROUTES.settings,
    loader: settingsLoader,
    ErrorBoundary: PageRouteError,
    lazy: { Component: lazyComponent(() => import('./pages/SettingsPage.jsx')) },
  },
]
