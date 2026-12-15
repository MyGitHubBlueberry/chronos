import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markNotificationRead } from '../api.js'
import { findCachedNotification } from './findCachedNotification.js'
import { markNotificationInPages } from './markNotificationInPages.js'
import { notificationKeys, notificationMutationKeys } from './notificationKeys.constants.js'
import { restoreSnapshots } from './restoreSnapshots.js'

export const useMarkNotificationRead = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: notificationMutationKeys.markRead,
    mutationFn: markNotificationRead,
    onMutate: async (id) => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all })

      const wasUnread = findCachedNotification(queryClient, id)?.isRead === false
      const snapshots = queryClient.getQueriesData({ queryKey: notificationKeys.all })

      queryClient.setQueriesData({ queryKey: notificationKeys.lists }, (data) => markNotificationInPages(data, id))

      if (wasUnread) {
        queryClient.setQueryData(notificationKeys.unreadCount, (count) => (count === undefined ? count : Math.max(count - 1, 0)))
      }

      return { snapshots }
    },
    onError: (_error, _id, context) => restoreSnapshots(queryClient, context?.snapshots ?? []),
    onSettled: () => {
      const isLastPending = queryClient.isMutating({ mutationKey: notificationMutationKeys.markRead }) === 1

      return isLastPending ? queryClient.invalidateQueries({ queryKey: notificationKeys.all }) : undefined
    },
  })
}
