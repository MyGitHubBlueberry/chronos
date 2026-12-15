import { addDays } from '../dates/addDays.js'
import { EVENT_TYPES, RECURRENCE_SCOPES } from '../events.constants.js'
import { EVENT_DATE_FIELDS } from './eventForm.constants.js'
import { readFormDates } from './readFormDates.js'

const pointEnd = (event, start, isAllDay) => {
  if (!event.end) return undefined

  return isAllDay ? addDays(start, 1) : new Date(start.getTime() + (event.end.getTime() - event.start.getTime()))
}

const isStartKept = (data, initial) =>
  data.isAllDay === initial.isAllDay &&
  data.startDate === initial.startDate &&
  (data.isAllDay || data.startTime === initial.startTime)

const isEndKept = (data, initial) =>
  data.isAllDay === initial.isAllDay &&
  data.endDate === initial.endDate &&
  (data.isAllDay || data.endTime === initial.endTime)

const toDateValues = (data, initial, event, scope) => {
  const dates = readFormDates(data)
  const start = isStartKept(data, initial) ? event.start : dates.start
  const end = isEndKept(data, initial) && event.end ? event.end : dates.end
  const isOccurrence = scope === RECURRENCE_SCOPES.this

  if (event.type === EVENT_TYPES.arrangement) {
    return isOccurrence ? { start, end } : { start, end, isAllDay: data.isAllDay }
  }

  return isOccurrence ? { start } : { start, isAllDay: data.isAllDay, end: pointEnd(event, start, data.isAllDay) }
}

export const haveDatesChanged = (data, initial, scope) =>
  scope !== RECURRENCE_SCOPES.all && EVENT_DATE_FIELDS.some((field) => data[field] !== initial[field])

export const toUpdateValues = (data, initial, event) => {
  const scope = data.scope ?? undefined
  const values = {
    ...(data.title !== initial.title && { title: data.title }),
    ...(data.description !== initial.description && { description: data.description }),
    ...(data.categoryId !== initial.categoryId && { categoryId: data.categoryId }),
    ...(data.color && data.color !== initial.color && { color: data.color }),
    ...(haveDatesChanged(data, initial, scope) && toDateValues(data, initial, event, scope)),
  }

  return Object.fromEntries(Object.entries(values).filter(([, value]) => value !== undefined))
}
