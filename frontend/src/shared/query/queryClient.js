import { QueryClient } from '@tanstack/react-query'
import { QUERY_NETWORK_MODE, QUERY_STALE_TIME_MS } from './queryClient.constants.js'
import { shouldRetryQuery } from './shouldRetryQuery.js'

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: QUERY_STALE_TIME_MS,
      retry: shouldRetryQuery,
      networkMode: QUERY_NETWORK_MODE,
    },
    mutations: {
      networkMode: QUERY_NETWORK_MODE,
    },
  },
})
