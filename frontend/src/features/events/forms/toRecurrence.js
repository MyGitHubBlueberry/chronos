import { RECURRENCE_END_MODES, RECURRENCE_FREQUENCIES, RECURRENCE_MODES } from '../events.constants.js'
import { DEFAULT_RECURRENCE_INTERVAL, REPEAT_NONE } from './eventForm.constants.js'
import { toApiStart } from './toApiStart.js'

const byFrequency = {
  [RECURRENCE_FREQUENCIES.daily]: () => ({}),
  [RECURRENCE_FREQUENCIES.weekly]: (anchor) => ({ weekly: { days_of_week: [anchor.getUTCDay()] } }),
  [RECURRENCE_FREQUENCIES.monthly]: (anchor) => ({
    monthly: { mode: RECURRENCE_MODES.dayOfMonth, day_of_month: anchor.getUTCDate() },
  }),
  [RECURRENCE_FREQUENCIES.yearly]: (anchor) => ({
    yearly: { mode: RECURRENCE_MODES.date, month: anchor.getUTCMonth() + 1, day_of_month: anchor.getUTCDate() },
  }),
}

export const toRecurrence = (repeat, start, isAllDay) => {
  if (repeat === REPEAT_NONE || !byFrequency[repeat]) return undefined

  return {
    frequency: repeat,
    interval: DEFAULT_RECURRENCE_INTERVAL,
    ...byFrequency[repeat](toApiStart(start, isAllDay)),
    end: { mode: RECURRENCE_END_MODES.never },
  }
}
