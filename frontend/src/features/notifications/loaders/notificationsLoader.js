import { noop } from '@tanstack/react-query'
import { queryClient } from '../../../shared/query/index.js'
import { parseShowRead } from '../parseShowRead.js'
import { notificationsInfiniteQueryOptions } from '../queries/notificationsInfiniteQueryOptions.js'

export const notificationsLoader = async ({ request }) => {
  const options = notificationsInfiniteQueryOptions({ showRead: parseShowRead(new URL(request.url).searchParams) })

  if (queryClient.getQueryData(options.queryKey) === undefined) await queryClient.infiniteQuery(options)
  else queryClient.infiniteQuery(options).catch(noop)

  return null
}
