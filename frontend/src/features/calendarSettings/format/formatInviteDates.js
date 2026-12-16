import { formatOccurrenceDate } from '../../events/recurrence/formatOccurrenceDate.js'

export const formatInviteDates = (invite, { isRecurring, t }) =>
  formatOccurrenceDate(invite.occurrenceStart, invite.isAllDay) ??
  (isRecurring && invite.eventId ? t('eventInvite.everyDate') : null)
