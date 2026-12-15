import { calendarRoutes } from '../../features/calendar/calendar.routes.jsx'
import { eventsRoutes } from '../../features/events/events.routes.jsx'
import { notificationsRoutes } from '../../features/notifications/notifications.routes.jsx'
import { settingsRoutes } from '../../features/settings/settings.routes.jsx'
import { PREFETCH_IDLE_FALLBACK_DELAY_MS } from './routing.constants.js'

const SHELL_ROUTES = Object.freeze([...calendarRoutes, ...eventsRoutes, ...notificationsRoutes, ...settingsRoutes])

const canPrefetch = () => navigator.onLine && !navigator.connection?.saveData

const prefetchComponents = () => {
  if (!canPrefetch()) return

  SHELL_ROUTES.forEach((route) => route.lazy?.Component?.())
}

export const scheduleShellPrefetch = () => {
  if ('requestIdleCallback' in window) {
    const handle = window.requestIdleCallback(prefetchComponents)

    return () => window.cancelIdleCallback(handle)
  }

  const handle = window.setTimeout(prefetchComponents, PREFETCH_IDLE_FALLBACK_DELAY_MS)

  return () => window.clearTimeout(handle)
}
