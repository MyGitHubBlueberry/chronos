import { RECURRENCE_SCOPES } from '../events.constants.js'
import { EVENT_FORM_ERROR_KEYS, EVENT_FORM_FIELDS } from './eventForm.constants.js'
import { isDayLockedSeries } from './isDayLockedSeries.js'
import { readFormDates } from './readFormDates.js'
import { toApiStart } from './toApiStart.js'
import { toSeriesDayKey } from './toSeriesDayKey.js'
import { haveDatesChanged } from './toUpdateValues.js'

export const findSeriesDayError = (data, { initial, event, recurrence, calendarTimeZone }) => {
  if (data.scope !== RECURRENCE_SCOPES.thisAndFuture || !isDayLockedSeries(recurrence)) return null
  if (!haveDatesChanged(data, initial, data.scope)) return null

  const { start } = readFormDates(data)

  if (!start) return null

  const nextDay = toSeriesDayKey(toApiStart(start, data.isAllDay), data.isAllDay, calendarTimeZone)
  const currentDay = toSeriesDayKey(toApiStart(event.start, event.isAllDay), event.isAllDay, calendarTimeZone)
  const field = data.isAllDay ? EVENT_FORM_FIELDS.startDate : EVENT_FORM_FIELDS.startTime

  return nextDay === currentDay ? null : { [field]: EVENT_FORM_ERROR_KEYS.seriesDayChanged }
}
