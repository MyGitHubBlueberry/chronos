import { CALENDAR_VIEW_PARAMS, EVENT_TYPE_VALUES, OBJECT_ID_PATTERN } from '../events.constants.js'
import { parseDayKey } from '../dates/parseDayKey.js'

export const parseCalendarViewParams = (searchParams, today = new Date()) => {
  const type = searchParams.get(CALENDAR_VIEW_PARAMS.type)
  const category = searchParams.get(CALENDAR_VIEW_PARAMS.category)

  return {
    date: parseDayKey(searchParams.get(CALENDAR_VIEW_PARAMS.date)) ?? today,
    category: OBJECT_ID_PATTERN.test(category ?? '') ? category : null,
    type: EVENT_TYPE_VALUES.includes(type) ? type : null,
  }
}
