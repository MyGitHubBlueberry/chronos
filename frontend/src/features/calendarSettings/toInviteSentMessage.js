import { isolate } from '../../shared/i18n/isolate.js'
import { dateFormatters } from '../events/format/dateFormatters.js'
import { INVITE_SENT_KEYS } from './calendarSettingsView.constants.js'

export const toInviteSentMessage = (t, { recipient, scope, eventTitle, occurrenceDay }) =>
  t(scope ? INVITE_SENT_KEYS[scope] : INVITE_SENT_KEYS.once, {
    recipient: isolate(recipient),
    title: isolate(eventTitle),
    date: occurrenceDay ? dateFormatters.weekdayDate.format(occurrenceDay) : undefined,
  })
