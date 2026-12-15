import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { NOTIFICATIONS_REFETCH_INTERVAL_MS } from '../notifications.constants.js'
import { flattenPages } from './flattenPages.js'
import { notificationsInfiniteQueryOptions } from './notificationsInfiniteQueryOptions.js'

export const useNotificationsQuery = ({ showRead = false } = {}) => {
  const {
    data,
    isError,
    isFetching,
    isPlaceholderData,
    refetch,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  } = useInfiniteQuery({
    ...notificationsInfiniteQueryOptions({ showRead }),
    placeholderData: keepPreviousData,
    refetchInterval: NOTIFICATIONS_REFETCH_INTERVAL_MS,
  })

  return {
    hasData: data !== undefined,
    isLoadError: isError && data === undefined,
    isFetching,
    isUpdating: isPlaceholderData,
    refetch,
    notifications: flattenPages(data),
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isFetchNextPageError,
  }
}
