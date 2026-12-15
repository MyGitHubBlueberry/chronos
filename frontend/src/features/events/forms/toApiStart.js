import { localDayToUtcIso } from '../dates/localDayToUtcIso.js'

export const toApiStart = (start, isAllDay) => new Date(isAllDay ? localDayToUtcIso(start) : start.toISOString())
