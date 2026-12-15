import { toUtcDayKey } from '../dates/toUtcDayKey.js'
import { RECURRENCE_SCOPES } from '../events.constants.js'
import { EVENT_FORM_ERROR_KEYS, EVENT_FORM_FIELDS } from './eventForm.constants.js'
import { isDayLockedSeries } from './isDayLockedSeries.js'
import { readFormDates } from './readFormDates.js'
import { toApiStart } from './toApiStart.js'
import { haveDatesChanged } from './toUpdateValues.js'

export const findSeriesDayError = (data, { initial, event, recurrence }) => {
  if (data.scope !== RECURRENCE_SCOPES.thisAndFuture || !isDayLockedSeries(recurrence)) return null
  if (!haveDatesChanged(data, initial, data.scope)) return null

  const { start } = readFormDates(data)

  if (!start) return null

  const isSameServerDay = toUtcDayKey(toApiStart(start, data.isAllDay)) === toUtcDayKey(toApiStart(event.start, event.isAllDay))
  const field = data.isAllDay ? EVENT_FORM_FIELDS.startDate : EVENT_FORM_FIELDS.startTime

  return isSameServerDay ? null : { [field]: EVENT_FORM_ERROR_KEYS.seriesDayChanged }
}
