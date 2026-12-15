import { queryClient } from './queryClient.js'

export const resetQueryCache = async () => {
  await queryClient.cancelQueries()
  queryClient.clear()
}
