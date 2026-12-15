import { useQuery } from '@tanstack/react-query'
import { unreadCountQueryOptions } from './unreadCountQueryOptions.js'

export const useUnreadNotificationsCount = () => useQuery(unreadCountQueryOptions()).data ?? 0
