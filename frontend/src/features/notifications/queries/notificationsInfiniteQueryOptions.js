import { infiniteQueryOptions } from '@tanstack/react-query'
import { listNotifications } from '../api.js'
import { FIRST_PAGE, NOTIFICATIONS_PAGE_LIMIT } from '../notificationsApi.constants.js'
import { toNotificationViewModel } from '../toNotificationViewModel.js'
import { notificationKeys } from './notificationKeys.constants.js'

const fetchNotificationsPage = async ({ page, showRead }) => {
  const envelope = await listNotifications({ page, limit: NOTIFICATIONS_PAGE_LIMIT, isRead: showRead ? undefined : false })

  return { ...envelope, data: envelope.data.map(toNotificationViewModel) }
}

export const notificationsInfiniteQueryOptions = ({ showRead }) =>
  infiniteQueryOptions({
    queryKey: notificationKeys.list(showRead),
    queryFn: ({ pageParam }) => fetchNotificationsPage({ page: pageParam, showRead }),
    initialPageParam: FIRST_PAGE,
    getNextPageParam: (lastPage) => (lastPage.page < lastPage.total_pages ? lastPage.page + 1 : undefined),
  })
