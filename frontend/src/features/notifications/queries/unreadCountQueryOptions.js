import { queryOptions } from '@tanstack/react-query'
import { listNotifications } from '../api.js'
import { FIRST_PAGE, UNREAD_COUNT_PAGE_LIMIT } from '../notificationsApi.constants.js'
import { NOTIFICATIONS_REFETCH_INTERVAL_MS, UNREAD_COUNT_STALE_TIME_MS } from '../notifications.constants.js'
import { notificationKeys } from './notificationKeys.constants.js'

const fetchUnreadCount = async () => {
  const envelope = await listNotifications({ page: FIRST_PAGE, limit: UNREAD_COUNT_PAGE_LIMIT, isRead: false })

  return envelope.total
}

export const unreadCountQueryOptions = () =>
  queryOptions({
    queryKey: notificationKeys.unreadCount,
    queryFn: fetchUnreadCount,
    staleTime: UNREAD_COUNT_STALE_TIME_MS,
    refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL_MS,
  })
