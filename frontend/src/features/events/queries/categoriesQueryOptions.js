import { queryOptions } from '@tanstack/react-query'
import { listCategories } from '../api.js'
import { toCategoryViewModel } from '../viewModels/toCategoryViewModel.js'
import { eventKeys } from './eventKeys.constants.js'

export const categoriesQueryOptions = (calendarId) =>
  queryOptions({
    queryKey: eventKeys.categories(calendarId),
    queryFn: async () => (await listCategories(calendarId)).map(toCategoryViewModel),
  })
