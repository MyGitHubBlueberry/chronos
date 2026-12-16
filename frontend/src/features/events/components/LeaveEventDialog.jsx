import { getSessionUser } from '../../../shared/api/index.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import ConfirmDialog from '../../calendarSettings/components/ConfirmDialog.jsx'
import { useRemoveInvitee } from '../mutations/useRemoveInvitee.js'

const LeaveEventDialog = ({ open, event, onClose, onLeft }) => {
  const { t } = useTranslation('events')
  const removeInvitee = useRemoveInvitee()

  const handleConfirm = () =>
    removeInvitee
      .mutateAsync({ calendarId: event.calendarId, eventId: event.id, userId: getSessionUser()?._id })
      .then(onLeft)
      .catch(() => undefined)

  return (
    <ConfirmDialog
      open={open}
      onClose={onClose}
      onConfirm={handleConfirm}
      title={t('peek.leaveTitle')}
      description={t('peek.leaveDescription')}
      confirmLabel={t('peek.leave')}
      pendingLabel={t('peek.leaving')}
      isPending={removeInvitee.isPending}
      error={removeInvitee.error && t('invitees.actionError')}
    />
  )
}

export default LeaveEventDialog
