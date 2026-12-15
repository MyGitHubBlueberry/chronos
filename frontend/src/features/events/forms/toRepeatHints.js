import { toDayKey } from '../dates/toDayKey.js'
import { toUtcDayKey } from '../dates/toUtcDayKey.js'
import { RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { dateFormatters } from '../format/dateFormatters.js'
import { ANCHOR_HINT_KEYS, MONTHLY_SKIP_FROM_DAY } from './eventForm.constants.js'
import { readFormDates } from './readFormDates.js'
import { toApiStart } from './toApiStart.js'

const anchorValues = {
  [RECURRENCE_FREQUENCIES.weekly]: (anchor) => ({ day: dateFormatters.weekdayUtc.format(anchor) }),
  [RECURRENCE_FREQUENCIES.monthly]: (anchor) => ({ day: anchor.getUTCDate() }),
  [RECURRENCE_FREQUENCIES.yearly]: (anchor) => ({ date: dateFormatters.monthDayUtc.format(anchor) }),
}

export const toRepeatHints = (values, t) => {
  const { start } = readFormDates(values)
  const describeAnchor = anchorValues[values.repeat]

  if (!start || !describeAnchor) return []

  const anchor = toApiStart(start, values.isAllDay)
  const isShifted = toUtcDayKey(anchor) !== toDayKey(start)
  const skipDay = values.repeat === RECURRENCE_FREQUENCIES.monthly && anchor.getUTCDate() >= MONTHLY_SKIP_FROM_DAY ? anchor.getUTCDate() : null

  return [
    isShifted && t(ANCHOR_HINT_KEYS[values.repeat], describeAnchor(anchor)),
    skipDay && t('form.repeatMonthlyHint', { day: skipDay }),
  ].filter(Boolean)
}
