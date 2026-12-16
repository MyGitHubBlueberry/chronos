import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { QueryClientProvider } from '@tanstack/react-query'
import { RouterProvider } from 'react-router'
import '@fontsource-variable/inter/wght.css'
import './styles/tokens.css'
import './styles/base.css'
import { router } from './app/router.jsx'
import { redirectToLoginOnSessionExpiry } from './app/routing/redirectToLoginOnSessionExpiry.js'
import { reloadOnPreloadError } from './app/routing/reloadOnPreloadError.js'
import { queryClient } from './shared/query/index.js'
import { startThemeSync } from './shared/theme/index.js'
import { startTimeFormatSync } from './shared/timeFormat/index.js'

startThemeSync()
startTimeFormatSync()
reloadOnPreloadError(router)
redirectToLoginOnSessionExpiry(router)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
)
