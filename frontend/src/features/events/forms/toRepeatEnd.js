import { RECURRENCE_END_MODES } from '../events.constants.js'
import { toUntilAt } from './toUntilAt.js'

const NEVER_END = Object.freeze({ mode: RECURRENCE_END_MODES.never })

const END_BUILDERS = {
  [RECURRENCE_END_MODES.never]: () => NEVER_END,
  [RECURRENCE_END_MODES.count]: (values) => ({ mode: RECURRENCE_END_MODES.count, count: Number(values.repeatCount) }),
  [RECURRENCE_END_MODES.until]: (values) => {
    const untilAt = toUntilAt(values.repeatUntil, values.isAllDay)

    return untilAt ? { mode: RECURRENCE_END_MODES.until, until_at: untilAt.toISOString() } : NEVER_END
  },
}

export const toRepeatEnd = (values) => END_BUILDERS[values.repeatEnd](values)
