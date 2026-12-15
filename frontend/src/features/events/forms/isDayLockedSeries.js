import { RECURRENCE_FREQUENCIES } from '../events.constants.js'

export const isDayLockedSeries = (recurrence) => Boolean(recurrence) && recurrence.frequency !== RECURRENCE_FREQUENCIES.daily
