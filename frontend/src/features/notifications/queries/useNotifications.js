import { useSuspenseInfiniteQuery } from '@tanstack/react-query'
import { flattenPages } from './flattenPages.js'
import { notificationsInfiniteQueryOptions } from './notificationsInfiniteQueryOptions.js'

export const useNotifications = ({ showRead = false } = {}) => {
  const { data, fetchNextPage, hasNextPage, isFetchingNextPage, isFetchNextPageError } = useSuspenseInfiniteQuery(
    notificationsInfiniteQueryOptions({ showRead }),
  )

  return {
    notifications: flattenPages(data),
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  }
}
