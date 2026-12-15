import { useState } from 'react'
import { useNavigate } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import { CALENDAR_NOTICE_KEYS, CALENDARS_LOCATION_NOTICE_KEY } from '../../calendar/calendar.constants.js'
import { SETTINGS_DIALOGS } from '../calendarSettingsView.constants.js'
import { useArchiveCalendar } from '../mutations/useArchiveCalendar.js'
import { useDeleteCalendar } from '../mutations/useDeleteCalendar.js'
import { useLeaveCalendar } from '../mutations/useLeaveCalendar.js'
import { useUnarchiveCalendar } from '../mutations/useUnarchiveCalendar.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import ConfirmDialog from './ConfirmDialog.jsx'
import DeleteCalendarDialog from './DeleteCalendarDialog.jsx'
import LiveStatus from './LiveStatus.jsx'
import styles from './CalendarActionsSection.module.css'

const lockedNoteKey = (calendar) => {
  if (calendar.isHoliday) return 'actions.holidayCalendarNote'
  if (calendar.isDefault) return 'actions.mainCalendarNote'

  return null
}

const CalendarActionsSection = ({ calendar, capabilities, onLeave }) => {
  const { t } = useTranslation('calendarSettings')
  const navigate = useNavigate()
  const archive = useArchiveCalendar()
  const unarchive = useUnarchiveCalendar()
  const deleteCalendar = useDeleteCalendar()
  const leave = useLeaveCalendar()
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, key: 0 })
  const [status, setStatus] = useState('')
  const archiveMutation = capabilities.canUnarchive ? unarchive : archive
  const noteKey = calendar.isOwner ? lockedNoteKey(calendar) : null
  const errorOf = (mutation) => mutation.error && t(toCalendarSettingsErrorKey(mutation.error))
  const leaveToCalendars = (messageKey) => {
    onLeave()
    navigate(ROUTES.calendars, {
      replace: true,
      state: { [CALENDARS_LOCATION_NOTICE_KEY]: { messageKey, values: { title: calendar.title } } },
    })
  }

  const openDialog = (kind) => {
    deleteCalendar.reset()
    leave.reset()
    setDialog((current) => ({ kind, key: current.key + 1 }))
  }

  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  const handleArchiveToggle = () => {
    if (archiveMutation.isPending) return

    const doneKey = capabilities.canUnarchive ? 'actions.unarchived' : 'actions.archived'

    archive.reset()
    unarchive.reset()
    setStatus('')
    archiveMutation.mutate({ calendarId: calendar.id }, { onSuccess: () => setStatus(t(doneKey)) })
  }

  const archiveLabel = capabilities.canUnarchive
    ? t(unarchive.isPending ? 'actions.unarchiving' : 'actions.unarchive')
    : t(archive.isPending ? 'actions.archiving' : 'actions.archive')

  return (
    <Disclosure title={t('actions.title')} headingLevel={2}>
      <div className={styles.stack}>
        {(capabilities.canArchive || capabilities.canUnarchive) && (
          <div className={styles.action}>
            <Button
              variant="default"
              className={styles.button}
              aria-busy={archiveMutation.isPending || undefined}
              onClick={handleArchiveToggle}
            >
              {archiveLabel}
            </Button>
            <p className={styles.footnote}>
              {capabilities.canUnarchive ? t('actions.unarchiveFooter') : t('actions.archiveFooter')}
            </p>
            <FormError>{errorOf(archive) || errorOf(unarchive)}</FormError>
            <LiveStatus>{status}</LiveStatus>
          </div>
        )}
        {capabilities.canLeave && (
          <div className={styles.action}>
            <Button variant="destructive" className={styles.button} onClick={() => openDialog(SETTINGS_DIALOGS.leave)}>
              {t('actions.leave')}
            </Button>
            <p className={styles.footnote}>{t('actions.leaveFooter')}</p>
          </div>
        )}
        {capabilities.canDelete && (
          <div className={styles.action}>
            <Button variant="destructive" className={styles.button} onClick={() => openDialog(SETTINGS_DIALOGS.delete)}>
              {t('actions.delete')}
            </Button>
            <p className={styles.footnote}>{t('actions.deleteFooter')}</p>
          </div>
        )}
        {noteKey && <p className={styles.note}>{t(noteKey)}</p>}
      </div>
      {capabilities.canLeave && (
        <ConfirmDialog
          open={dialog.kind === SETTINGS_DIALOGS.leave}
          onClose={closeDialog}
          onConfirm={() =>
            leave.mutate({ calendarId: calendar.id }, { onSuccess: () => leaveToCalendars(CALENDAR_NOTICE_KEYS.left) })
          }
          title={t('leaveDialog.title', { title: isolate(calendar.title) })}
          description={t('leaveDialog.description')}
          confirmLabel={t('leaveDialog.confirm')}
          pendingLabel={t('leaveDialog.pending')}
          isPending={leave.isPending}
          error={errorOf(leave)}
        />
      )}
      {capabilities.canDelete && (
        <DeleteCalendarDialog
          key={dialog.key}
          open={dialog.kind === SETTINGS_DIALOGS.delete}
          calendarTitle={calendar.title}
          isPending={deleteCalendar.isPending}
          error={errorOf(deleteCalendar)}
          onClose={closeDialog}
          onConfirm={() =>
            deleteCalendar.mutate(
              { calendarId: calendar.id },
              { onSuccess: () => leaveToCalendars(CALENDAR_NOTICE_KEYS.deleted) },
            )
          }
        />
      )}
    </Disclosure>
  )
}

export default CalendarActionsSection
