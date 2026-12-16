import { RECURRENCE_FREQUENCIES, RECURRENCE_MODES } from '../events.constants.js'
import { DEFAULT_RECURRENCE_INTERVAL, REPEAT_CUSTOM, REPEAT_NONE } from './eventForm.constants.js'

const SIMPLE_RULES = {
  [RECURRENCE_FREQUENCIES.daily]: () => true,
  [RECURRENCE_FREQUENCIES.weekly]: (recurrence) => (recurrence.weekly?.days_of_week?.length ?? 0) <= 1,
  [RECURRENCE_FREQUENCIES.monthly]: (recurrence) =>
    !recurrence.monthly ||
    (recurrence.monthly.mode === RECURRENCE_MODES.dayOfMonth && !recurrence.monthly.is_last_day_of_month),
  [RECURRENCE_FREQUENCIES.yearly]: (recurrence) => !recurrence.yearly || recurrence.yearly.mode === RECURRENCE_MODES.date,
}

export const toRepeatPreset = (recurrence) => {
  if (!recurrence) return REPEAT_NONE

  const isSimple =
    Boolean(SIMPLE_RULES[recurrence.frequency]?.(recurrence)) &&
    (recurrence.interval ?? DEFAULT_RECURRENCE_INTERVAL) === DEFAULT_RECURRENCE_INTERVAL

  return isSimple ? recurrence.frequency : REPEAT_CUSTOM
}
