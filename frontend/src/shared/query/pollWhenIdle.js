import { queryClient } from './queryClient.js'

export const pollWhenIdle = (intervalMs) => () => (queryClient.isMutating() > 0 ? false : intervalMs)
