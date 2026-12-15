import { flattenPages } from './flattenPages.js'
import { notificationKeys } from './notificationKeys.constants.js'

export const findCachedNotification = (queryClient, id) =>
  queryClient
    .getQueriesData({ queryKey: notificationKeys.lists })
    .flatMap(([, data]) => flattenPages(data))
    .find((notification) => notification.id === id)
