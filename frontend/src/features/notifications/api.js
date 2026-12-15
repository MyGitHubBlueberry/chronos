import { apiRequest } from '../../shared/api/index.js'
import { INVITES_API_PATHS, NOTIFICATIONS_API_PATHS, NOTIFICATIONS_PAGE_LIMIT, FIRST_PAGE } from './notificationsApi.constants.js'

export const listNotifications = ({ page = FIRST_PAGE, limit = NOTIFICATIONS_PAGE_LIMIT, isRead } = {}) => {
  const params = new URLSearchParams({ page, limit })

  if (isRead !== undefined) params.set('is_read', String(isRead))

  return apiRequest(`${NOTIFICATIONS_API_PATHS.list}?${params}`)
}

export const markNotificationRead = (id) => apiRequest(NOTIFICATIONS_API_PATHS.read(id), { method: 'PATCH' })

export const markAllNotificationsRead = () => apiRequest(NOTIFICATIONS_API_PATHS.readAll, { method: 'PATCH' })

export const acceptInvite = (inviteId) => apiRequest(INVITES_API_PATHS.accept(inviteId), { method: 'POST' })

export const declineInvite = (inviteId) => apiRequest(INVITES_API_PATHS.decline(inviteId), { method: 'POST' })
