import { EVENT_SEARCH_KEYS } from './eventSearch.constants.js'

export const resolveResultFocusTarget = ({ results, current, key, input }) => {
  const index = results.indexOf(current)
  const targets = {
    [EVENT_SEARCH_KEYS.next]: results[Math.min(index + 1, results.length - 1)],
    [EVENT_SEARCH_KEYS.previous]: index <= 0 ? input : results[index - 1],
    [EVENT_SEARCH_KEYS.first]: results[0],
    [EVENT_SEARCH_KEYS.last]: results.at(-1),
  }

  return targets[key] ?? null
}
