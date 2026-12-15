import { EVENT_SEARCH_STATUSES } from './eventSearch.constants.js'

export const toSearchStatus = ({ hasQuery, hasData, isError, result }) => {
  if (!hasQuery) return EVENT_SEARCH_STATUSES.idle
  if (isError && !hasData) return EVENT_SEARCH_STATUSES.error
  if (!hasData || !result) return EVENT_SEARCH_STATUSES.loading
  if (result.total === 0) return EVENT_SEARCH_STATUSES.empty

  return EVENT_SEARCH_STATUSES.results
}
