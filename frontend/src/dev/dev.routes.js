import { DEV_ROUTES } from './dev.constants.js'

export const devRoutes = import.meta.env.DEV
  ? [
      {
        path: DEV_ROUTES.ui,
        lazy: async () => ({ Component: (await import('./UiShowcase.jsx')).default }),
      },
    ]
  : []
