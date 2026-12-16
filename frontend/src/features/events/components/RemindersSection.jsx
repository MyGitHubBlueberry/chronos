import { useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { PlusIcon } from '../../../shared/ui/icons/index.js'
import SettingsList from '../../calendarSettings/components/SettingsList.jsx'
import { RECURRENCE_SCOPES } from '../events.constants.js'
import { EVENT_TITLE_MAX_LENGTH, REMINDER_SCOPE_OPTIONS } from '../forms/eventForm.constants.js'
import { useCreateReminder } from '../mutations/useCreateReminder.js'
import { useDeleteReminder } from '../mutations/useDeleteReminder.js'
import { remindersQueryOptions } from '../queries/remindersQueryOptions.js'
import ReminderDialog from './ReminderDialog.jsx'
import ReminderRow from './ReminderRow.jsx'
import styles from './RemindersSection.module.css'

const RemindersSection = ({ calendarId, eventId, eventTitle, isRecurring, occurrenceStart }) => {
  const { t } = useTranslation('events')
  const remindersQuery = useQuery(remindersQueryOptions(calendarId, eventId))
  const createReminder = useCreateReminder()
  const deleteReminder = useDeleteReminder()
  const [isDialogOpen, setDialogOpen] = useState(false)
  const [dialogKey, setDialogKey] = useState(0)
  const [removingIds, setRemovingIds] = useState([])
  const reminders = remindersQuery.data ?? []

  const openDialog = () => {
    setDialogKey((key) => key + 1)
    setDialogOpen(true)
  }

  const handleCreate = (body) => {
    const { scope, ...rest } = body

    return createReminder.mutateAsync({
      calendarId,
      eventId,
      body: {
        ...rest,
        occurrence_scope: scope,
        related_occurrence_start_at: scope === RECURRENCE_SCOPES.all ? undefined : occurrenceStart,
      },
    })
  }

  const handleRemove = (reminderId) => {
    setRemovingIds((current) => [...current, reminderId])
    deleteReminder
      .mutateAsync({ calendarId, eventId, reminderId })
      .catch(() => undefined)
      .finally(() => setRemovingIds((current) => current.filter((id) => id !== reminderId)))
  }

  const renderBody = () => {
    if (remindersQuery.isPending) return <p className={styles.empty}>{t('reminders.loading')}</p>

    if (remindersQuery.isError && !remindersQuery.data) {
      return (
        <div className={styles.loadError}>
          <FormError>{t('reminders.loadError')}</FormError>
          <Button variant="default" onClick={() => remindersQuery.refetch()}>
            {t('reminders.retry')}
          </Button>
        </div>
      )
    }

    if (reminders.length === 0) {
      return <p className={styles.empty}>{t('reminders.empty')}</p>
    }

    return (
      <SettingsList>
        {reminders.map((reminder) => (
          <ReminderRow
            key={reminder.id}
            reminder={reminder}
            isRemoving={removingIds.includes(reminder.id)}
            isHostRecurring={isRecurring}
            onRemove={handleRemove}
          />
        ))}
      </SettingsList>
    )
  }

  return (
    <Disclosure
      title={t('reminders.title')}
      headingLevel={2}
      defaultOpen
      actions={<IconButton label={t('reminders.add')} icon={<PlusIcon />} onClick={openDialog} />}
    >
      <div className={styles.stack}>
        {renderBody()}
        <FormError>{deleteReminder.error && t('reminders.actionError')}</FormError>
      </div>
      <ReminderDialog
        key={dialogKey}
        open={isDialogOpen}
        showScope={isRecurring}
        scopeOptions={REMINDER_SCOPE_OPTIONS}
        reminderTitle={`Reminder: ${eventTitle}`.slice(0, EVENT_TITLE_MAX_LENGTH)}
        onSubmit={handleCreate}
        onClose={() => setDialogOpen(false)}
      />
    </Disclosure>
  )
}

export default RemindersSection
