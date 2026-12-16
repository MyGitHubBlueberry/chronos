import { DEFAULT_RECURRENCE_INTERVAL, REPEAT_CUSTOM } from './eventForm.constants.js'
import { parseWholeNumber } from './parseWholeNumber.js'
import { readStartWeekday } from './readStartWeekday.js'
import { REPEAT_PATTERN_MODES } from './repeat.constants.js'
import { resolveRepeatWeekdays } from './resolveRepeatWeekdays.js'

const readStartOnlyWeekdays = (values) => {
  const weekday = readStartWeekday(values)

  return weekday === null ? [] : [weekday]
}

export const readRepeatChoices = (values) => {
  const isCustom = values.repeat === REPEAT_CUSTOM

  return {
    frequency: isCustom ? values.repeatFrequency : values.repeat,
    interval: isCustom ? (parseWholeNumber(values.repeatInterval) ?? DEFAULT_RECURRENCE_INTERVAL) : DEFAULT_RECURRENCE_INTERVAL,
    weekdays: isCustom ? resolveRepeatWeekdays(values) : readStartOnlyWeekdays(values),
    monthlyMode: isCustom ? values.repeatMonthlyMode : REPEAT_PATTERN_MODES.dayOfMonth,
    yearlyMode: isCustom ? values.repeatYearlyMode : REPEAT_PATTERN_MODES.date,
  }
}
