import { useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import IconButton from '../../../shared/ui/IconButton/IconButton.jsx'
import { PlusIcon } from '../../../shared/ui/icons/index.js'
import { RECURRENCE_SCOPES } from '../events.constants.js'
import { EVENT_TITLE_MAX_LENGTH } from '../forms/eventForm.constants.js'
import SettingsList from '../../calendarSettings/components/SettingsList.jsx'
import ReminderDialog from './ReminderDialog.jsx'
import ReminderRow from './ReminderRow.jsx'
import styles from './StagedRemindersSection.module.css'

const StagedRemindersSection = ({ reminders, isRecurring, eventTitle, onAdd, onRemove }) => {
  const { t } = useTranslation('events')
  const [isDialogOpen, setDialogOpen] = useState(false)
  const [dialogKey, setDialogKey] = useState(0)

  const openDialog = () => {
    setDialogKey((key) => key + 1)
    setDialogOpen(true)
  }

  const handleAdd = (body) => {
    onAdd({ offset: body.offset, offsetUnit: body.offset_unit, isSeries: body.scope === RECURRENCE_SCOPES.all })
  }

  return (
    <Disclosure
      title={t('reminders.title')}
      headingLevel={2}
      defaultOpen
      actions={<IconButton label={t('reminders.add')} icon={<PlusIcon />} onClick={openDialog} />}
    >
      <div className={styles.stack}>
        {reminders.length === 0 ? (
          <p className={styles.empty}>{t('reminders.empty')}</p>
        ) : (
          <SettingsList>
            {reminders.map((reminder) => (
              <ReminderRow
                key={reminder.localId}
                reminder={{
                  id: reminder.localId,
                  offset: reminder.offset,
                  offsetUnit: reminder.offsetUnit,
                  relatedOccurrenceStart: reminder.isSeries ? null : new Date(),
                }}
                isRemoving={false}
                isHostRecurring={isRecurring}
                onRemove={onRemove}
              />
            ))}
          </SettingsList>
        )}
      </div>
      <ReminderDialog
        key={dialogKey}
        open={isDialogOpen}
        showScope={isRecurring}
        reminderTitle={`Reminder: ${eventTitle}`.slice(0, EVENT_TITLE_MAX_LENGTH)}
        onSubmit={handleAdd}
        onClose={() => setDialogOpen(false)}
      />
    </Disclosure>
  )
}

export default StagedRemindersSection
