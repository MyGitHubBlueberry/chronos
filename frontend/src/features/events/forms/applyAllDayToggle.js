import { addDays } from '../dates/addDays.js'
import { parseDayKey } from '../dates/parseDayKey.js'
import { toDayKey } from '../dates/toDayKey.js'
import { MIDNIGHT_TIME_KEY } from './eventForm.constants.js'

export const applyAllDayToggle = (values, isAllDay) => {
  const endDay = parseDayKey(values.endDate)
  const endsAtNextMidnight = isAllDay && values.endTime === MIDNIGHT_TIME_KEY && endDay && values.endDate > values.startDate

  return {
    ...values,
    isAllDay,
    ...(endsAtNextMidnight && { endDate: toDayKey(addDays(endDay, -1)) }),
  }
}
