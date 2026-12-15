import { startOfDay } from '../dates/startOfDay.js'
import { EVENT_SEARCH_MAX_RESULTS, EVENT_SEARCH_SECTIONS } from './eventSearch.constants.js'
import { groupEventsByStartDay } from './groupEventsByStartDay.js'
import { isUpcomingEvent } from './isUpcomingEvent.js'
import { matchesSearchTokens } from './matchesSearchTokens.js'
import { pickNearestOccurrences } from './pickNearestOccurrences.js'
import { toSearchTokens } from './toSearchTokens.js'

const byStartAscending = (a, b) => a.start - b.start

export const searchEvents = (events, query, now) => {
  const tokens = toSearchTokens(query)

  if (tokens.length === 0) return null

  const matches = pickNearestOccurrences(
    events.filter((event) => matchesSearchTokens(event, tokens)),
    now,
  )
  const upcoming = matches.filter((event) => isUpcomingEvent(event, now)).toSorted(byStartAscending)
  const past = matches
    .filter((event) => !isUpcomingEvent(event, now))
    .toSorted((a, b) => byStartAscending(b, a))
  const shown = [...upcoming, ...past].slice(0, EVENT_SEARCH_MAX_RESULTS)
  const shownUpcoming = shown.slice(0, upcoming.length)
  const shownPast = shown.slice(upcoming.length)
  const sections = [
    { id: EVENT_SEARCH_SECTIONS.upcoming, groups: groupEventsByStartDay(shownUpcoming, startOfDay(new Date(now))) },
    { id: EVENT_SEARCH_SECTIONS.past, groups: groupEventsByStartDay(shownPast) },
  ].filter((section) => section.groups.length > 0)

  return { sections, total: matches.length, shownCount: shown.length }
}
