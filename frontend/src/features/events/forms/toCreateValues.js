import { EVENT_TYPES } from '../events.constants.js'
import { readFormDates } from './readFormDates.js'
import { toRecurrence } from './toRecurrence.js'

export const toCreateValues = (data, calendarTimeZone) => {
  const { start, end } = readFormDates(data)

  return {
    type: data.type,
    title: data.title,
    description: data.description.trim() ? data.description : undefined,
    isAllDay: data.isAllDay,
    start,
    end: data.type === EVENT_TYPES.arrangement ? end : undefined,
    categoryId: data.categoryId ?? undefined,
    color: data.color ?? undefined,
    recurrence: toRecurrence(data, calendarTimeZone),
  }
}
