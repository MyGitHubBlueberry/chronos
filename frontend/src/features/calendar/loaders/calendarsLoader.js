import { queryClient } from '../../../shared/query/index.js'
import { calendarsQueryOptions } from '../queries/calendarsQueryOptions.js'

export const calendarsLoader = async () => {
  await queryClient.ensureQueryData(calendarsQueryOptions())

  return null
}
