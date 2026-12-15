import { keepPreviousData, useInfiniteQuery } from '@tanstack/react-query'
import { hasSession } from '../../../shared/api/index.js'
import { flattenPages } from './flattenPages.js'
import { notificationsInfiniteQueryOptions } from './notificationsInfiniteQueryOptions.js'
import { notificationsRefetchInterval } from './notificationsRefetchInterval.js'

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
    enabled: hasSession,
    refetchInterval: notificationsRefetchInterval,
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
