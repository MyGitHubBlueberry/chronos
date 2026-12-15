import AppChunkLoadError from '../app/layout/AppChunkLoadError.jsx'
import { lazyComponent } from '../app/routing/lazyComponent.js'
import { DEV_ROUTES } from './dev.constants.js'

export const devRoutes = import.meta.env.DEV
  ? [
      {
        path: DEV_ROUTES.ui,
        lazy: { Component: lazyComponent(() => import('./UiShowcase.jsx'), { Fallback: AppChunkLoadError }) },
      },
    ]
  : []
