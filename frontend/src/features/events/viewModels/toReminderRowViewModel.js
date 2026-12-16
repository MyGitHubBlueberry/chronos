import { RECURRENCE_SCOPES } from '../events.constants.js'

export const toReminderRowViewModel = (raw) => ({
  id: raw._id,
  offset: raw.offset,
  offsetUnit: raw.offset_unit,
  occurrenceScope: raw.occurrence_scope ?? (raw.related_occurrence_start_at ? RECURRENCE_SCOPES.this : RECURRENCE_SCOPES.all),
})
