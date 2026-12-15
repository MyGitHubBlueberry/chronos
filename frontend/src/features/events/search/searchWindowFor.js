import { addDays } from '../dates/addDays.js'
import { startOfDay } from '../dates/startOfDay.js'
import { EVENT_SEARCH_WINDOW_DAYS } from './eventSearch.constants.js'

export const searchWindowFor = (now) => {
  const today = startOfDay(new Date(now))

  return { from: addDays(today, -EVENT_SEARCH_WINDOW_DAYS.back), to: addDays(today, EVENT_SEARCH_WINDOW_DAYS.ahead) }
}
