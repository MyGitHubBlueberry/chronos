import { addDays } from '../../events/dates/addDays.js'
import { toDayKey } from '../../events/dates/toDayKey.js'

export const dayKeyFromToday = (days = 0) => toDayKey(addDays(new Date(), days))
