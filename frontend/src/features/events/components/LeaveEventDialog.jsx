import { getSessionUser } from '../../../shared/api/index.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import ConfirmDialog from '../../calendarSettings/components/ConfirmDialog.jsx'
import { dateFormatters } from '../format/dateFormatters.js'
import { useRemoveInvitee } from '../mutations/useRemoveInvitee.js'

const LeaveEventDialog = ({ open, event, onClose, onLeft }) => {
  const { t } = useTranslation('events')
  const { t: tInvite } = useTranslation('calendarSettings')
  const removeInvitee = useRemoveInvitee()

  const date = event.isOccurrenceAttendee ? dateFormatters.weekdayDate.format(event.start) : null
  const leftMessage = tInvite(date ? 'eventInvite.leftDate' : 'eventInvite.left', { title: isolate(event.title), date })

  const handleConfirm = () =>
    removeInvitee
      .mutateAsync({
        calendarId: event.calendarId,
        eventId: event.id,
        userId: getSessionUser()?._id,
        occurrenceStart: event.isOccurrenceAttendee ? event.occurrenceStart : undefined,
      })
      .then(() => onLeft(leftMessage))
      .catch(() => undefined)

  const seriesDescription = event.isRecurring ? tInvite('eventInvite.leaveEveryDate') : t('peek.leaveDescription')
  const description = date ? tInvite('eventInvite.leaveDate', { date }) : seriesDescription

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={handleConfirm}
      title={t('peek.leaveTitle')}
      description={description}
      confirmLabel={t('peek.leave')}
      pendingLabel={t('peek.leaving')}
      isPending={removeInvitee.isPending}
      error={removeInvitee.error && t('invitees.actionError')}
    />
  )
}

export default LeaveEventDialog
