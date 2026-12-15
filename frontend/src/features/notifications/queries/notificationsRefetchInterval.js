import { hasSession } from '../../../shared/api/index.js'
import { NOTIFICATIONS_REFETCH_INTERVAL_MS } from '../notifications.constants.js'

export const notificationsRefetchInterval = () => (hasSession() ? NOTIFICATIONS_REFETCH_INTERVAL_MS : false)
