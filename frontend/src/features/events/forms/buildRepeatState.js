import { REPEAT_CUSTOM, REPEAT_NONE } from './eventForm.constants.js'
import { readRepeatChoices } from './readRepeatChoices.js'
import { readStartWeekday } from './readStartWeekday.js'
import { REPEAT_PATTERN_MODES } from './repeat.constants.js'
import { resolveRepeatPattern } from './resolveRepeatPattern.js'
import { resolveRepeatWeekdays } from './resolveRepeatWeekdays.js'
import { toRepeatHints } from './toRepeatHints.js'
import { toRepeatPatternLabels } from './toRepeatPatternLabels.js'
import { toRepeatPatterns } from './toRepeatPatterns.js'
import { toRepeatSummary } from './toRepeatSummary.js'
import { toRepeatWeekdayOptions } from './toRepeatWeekdayOptions.js'
import { toSeriesAnchor } from './toSeriesAnchor.js'

const NO_PATTERNS = Object.freeze({ monthly: Object.freeze([]), yearly: Object.freeze([]) })

const resolveMode = (items, value, fallback) => resolveRepeatPattern(items, value)?.value ?? fallback

export const buildRepeatState = ({ values, calendarTimeZone, isReady, isEdit, recurrence, event, t }) => {
  const isActive = values.repeat !== REPEAT_NONE
  const anchor = toSeriesAnchor(values, calendarTimeZone)
  const patterns = anchor ? toRepeatPatternLabels(toRepeatPatterns(anchor), t) : NO_PATTERNS
  const choices = readRepeatChoices(values)
  const lockedWeekday = readStartWeekday(values)
  const weekdays = resolveRepeatWeekdays(values)

  return {
    isReady,
    isActive,
    isCustom: values.repeat === REPEAT_CUSTOM,
    frequency: isActive ? choices.frequency : null,
    patterns,
    monthlyMode: resolveMode(patterns.monthly, values.repeatMonthlyMode, REPEAT_PATTERN_MODES.dayOfMonth),
    yearlyMode: resolveMode(patterns.yearly, values.repeatYearlyMode, REPEAT_PATTERN_MODES.date),
    weekdayOptions: toRepeatWeekdayOptions(weekdays, lockedWeekday),
    hints: isReady && !isEdit ? toRepeatHints(values, t, calendarTimeZone) : [],
    summary: isReady ? toRepeatSummary({ isEdit, recurrence, event, values, anchor, calendarTimeZone, t }) : null,
  }
}
