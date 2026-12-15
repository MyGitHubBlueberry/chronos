import { useMutation, useQueryClient } from '@tanstack/react-query'
import { markAllNotificationsRead } from '../api.js'
import { markAllInPages } from './markAllInPages.js'
import { notificationKeys, notificationMutationKeys } from './notificationKeys.constants.js'
import { restoreSnapshots } from './restoreSnapshots.js'

export const useMarkAllNotificationsRead = () => {
  const queryClient = useQueryClient()

  return useMutation({
    mutationKey: notificationMutationKeys.markAllRead,
    mutationFn: markAllNotificationsRead,
    onMutate: async () => {
      await queryClient.cancelQueries({ queryKey: notificationKeys.all })

      const snapshots = queryClient.getQueriesData({ queryKey: notificationKeys.all })

      queryClient.setQueriesData({ queryKey: notificationKeys.lists }, markAllInPages)
      queryClient.setQueryData(notificationKeys.unreadCount, (count) => (count === undefined ? count : 0))

      return { snapshots }
    },
    onError: (_error, _variables, context) => restoreSnapshots(queryClient, context?.snapshots ?? []),
    onSettled: () => queryClient.invalidateQueries({ queryKey: notificationKeys.all }),
  })
}
