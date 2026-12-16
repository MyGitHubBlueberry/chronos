import { useQuery } from '@tanstack/react-query'
import { useDebouncedValue } from '../../calendar/hooks/useDebouncedValue.js'
import { useNow } from '../../notifications/hooks/useNow.js'
import { eventsRangeQueryOptions } from '../queries/eventsRangeQueryOptions.js'
import {
  EVENT_SEARCH_DEBOUNCE_MS,
  EVENT_SEARCH_NOW_REFRESH_MS,
  EVENT_SEARCH_STALE_MS,
} from '../search/eventSearch.constants.js'
import { searchEvents } from '../search/searchEvents.js'
import { searchWindowFor } from '../search/searchWindowFor.js'
import { toSearchStatus } from '../search/toSearchStatus.js'
import { toSearchTokens } from '../search/toSearchTokens.js'
import { toDayKey } from '../dates/toDayKey.js'
import { utcToZonedFloating, zonedFloatingToUtc } from '../dates/timeZoneConversion.js'
import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { toEventErrorKey } from '../toEventErrorKey.js'

export const useEventSearch = (calendarId, query, { enabled }) => {
  const timeZone = getViewerTimeZone()
  const now = utcToZonedFloating(new Date(useNow(EVENT_SEARCH_NOW_REFRESH_MS)), timeZone)
  const searchWindow = searchWindowFor(now)
  const apiSearchWindow = {
    from: zonedFloatingToUtc(searchWindow.from, timeZone).toISOString(),
    to: zonedFloatingToUtc(searchWindow.to, timeZone).toISOString(),
  }
  const debouncedQuery = useDebouncedValue(query, EVENT_SEARCH_DEBOUNCE_MS)
  const eventsQuery = useQuery({
    ...eventsRangeQueryOptions(calendarId, apiSearchWindow),
    enabled,
    staleTime: EVENT_SEARCH_STALE_MS,
    refetchOnWindowFocus: false,
    refetchInterval: false,
  })
  const hasData = eventsQuery.data !== undefined
  const result = hasData ? searchEvents(eventsQuery.data, debouncedQuery, now) : null
  const hasQuery = toSearchTokens(debouncedQuery).length > 0

  return {
    status: toSearchStatus({ hasQuery, hasData, isError: eventsQuery.isError, result }),
    result,
    query: debouncedQuery,
    searchWindow,
    todayKey: toDayKey(now),
    errorKey: eventsQuery.isError ? toEventErrorKey(eventsQuery.error) : null,
    isSettling: query !== debouncedQuery,
    isRefreshing: hasData && eventsQuery.isFetching,
    onRetry: () => eventsQuery.refetch(),
  }
}
