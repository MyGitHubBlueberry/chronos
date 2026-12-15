import { EVENT_SEARCH_HAYSTACK_SEPARATOR } from './eventSearch.constants.js'
import { normalizeSearchText } from './normalizeSearchText.js'

export const matchesSearchTokens = (event, tokens) => {
  const haystack = normalizeSearchText([event.title, event.description].join(EVENT_SEARCH_HAYSTACK_SEPARATOR))

  return tokens.every((token) => haystack.includes(token))
}
