import { RECURRENCE_SCOPES } from '../events.constants.js'
import { DATE_LOCK_HINT_KEYS, EVENT_DATE_FIELDS, EVENT_DAY_FIELDS, EVENT_FORM_FIELDS } from './eventForm.constants.js'

const NO_LOCKS = Object.freeze({ fields: Object.freeze([]), datesHintKey: null, allDayHintKey: null })

export const resolveDateLocks = ({ scope, isRelativeReminder, isDayLocked }) => {
  if (isRelativeReminder) return { fields: EVENT_DATE_FIELDS, datesHintKey: DATE_LOCK_HINT_KEYS.relativeReminder, allDayHintKey: null }
  if (scope === RECURRENCE_SCOPES.all) return { fields: EVENT_DATE_FIELDS, datesHintKey: DATE_LOCK_HINT_KEYS.all, allDayHintKey: null }

  if (scope === RECURRENCE_SCOPES.thisAndFuture && isDayLocked) {
    return { fields: EVENT_DAY_FIELDS, datesHintKey: DATE_LOCK_HINT_KEYS.following, allDayHintKey: null }
  }

  if (scope === RECURRENCE_SCOPES.this) {
    return { fields: [EVENT_FORM_FIELDS.isAllDay], datesHintKey: null, allDayHintKey: DATE_LOCK_HINT_KEYS.allDayThis }
  }

  return NO_LOCKS
}
