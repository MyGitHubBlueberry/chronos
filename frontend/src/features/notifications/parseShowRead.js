import { SEEN_SEARCH_PARAM, SEEN_SEARCH_PARAM_ON } from './notifications.constants.js'

export const parseShowRead = (searchParams) => searchParams.get(SEEN_SEARCH_PARAM) === SEEN_SEARCH_PARAM_ON
