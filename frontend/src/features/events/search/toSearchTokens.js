import { EVENT_SEARCH_TOKEN_SEPARATOR } from './eventSearch.constants.js'
import { normalizeSearchText } from './normalizeSearchText.js'

export const toSearchTokens = (query) => normalizeSearchText(query).split(EVENT_SEARCH_TOKEN_SEPARATOR).filter(Boolean)
