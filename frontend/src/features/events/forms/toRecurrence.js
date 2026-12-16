import { RECURRENCE_FREQUENCIES } from '../events.constants.js'
import { REPEAT_NONE } from './eventForm.constants.js'
import { readRepeatChoices } from './readRepeatChoices.js'
import { resolveRepeatPattern } from './resolveRepeatPattern.js'
import { shiftWeekdays } from './shiftWeekdays.js'
import { toPatternPayload } from './toPatternPayload.js'
import { toRepeatEnd } from './toRepeatEnd.js'
import { toRepeatPatterns } from './toRepeatPatterns.js'
import { toSeriesAnchor } from './toSeriesAnchor.js'

const patternPayload = (frequency, mode, patterns) => ({
  [frequency]: toPatternPayload(frequency, resolveRepeatPattern(patterns[frequency], mode)),
})

const PATTERN_BUILDERS = {
  [RECURRENCE_FREQUENCIES.daily]: () => ({}),
  [RECURRENCE_FREQUENCIES.weekly]: (choices, anchor) => ({
    weekly: { days_of_week: shiftWeekdays(choices.weekdays, anchor.weekdayShift) },
  }),
  [RECURRENCE_FREQUENCIES.monthly]: (choices, anchor) =>
    patternPayload(RECURRENCE_FREQUENCIES.monthly, choices.monthlyMode, toRepeatPatterns(anchor)),
  [RECURRENCE_FREQUENCIES.yearly]: (choices, anchor) =>
    patternPayload(RECURRENCE_FREQUENCIES.yearly, choices.yearlyMode, toRepeatPatterns(anchor)),
}

export const toRecurrence = (values, calendarTimeZone) => {
  if (values.repeat === REPEAT_NONE) return undefined

  const anchor = toSeriesAnchor(values, calendarTimeZone)

  if (!anchor) return undefined

  const choices = readRepeatChoices(values)

  return {
    frequency: choices.frequency,
    interval: choices.interval,
    ...PATTERN_BUILDERS[choices.frequency](choices, anchor),
    end: toRepeatEnd(values),
  }
}
