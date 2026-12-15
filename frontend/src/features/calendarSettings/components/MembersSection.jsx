import { useState } from 'react'
import { useSuspenseQuery } from '@tanstack/react-query'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import { FOCUS_FALLBACK_ATTRIBUTE, SETTINGS_DIALOGS } from '../calendarSettingsView.constants.js'
import { getMemberLabel } from '../format/getMemberLabel.js'
import { sortMembers } from '../format/sortMembers.js'
import { useRowFocusFallback } from '../hooks/useRowFocusFallback.js'
import { useRemoveMember } from '../mutations/useRemoveMember.js'
import { getMemberActions } from '../permissions/getMemberActions.js'
import { membersQueryOptions } from '../queries/membersQueryOptions.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import ConfirmDialog from './ConfirmDialog.jsx'
import LiveStatus from './LiveStatus.jsx'
import MemberPermissionsDialog from './MemberPermissionsDialog.jsx'
import MemberRow from './MemberRow.jsx'
import SettingsList from './SettingsList.jsx'
import styles from './MembersSection.module.css'

const MembersSection = ({ calendarId, capabilities }) => {
  const { t } = useTranslation('calendarSettings')
  const { data: members } = useSuspenseQuery(membersQueryOptions(calendarId))
  const removeMember = useRemoveMember()
  const { containerRef, rememberFallback, restoreFocus } = useRowFocusFallback()
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, userId: null, name: '' })
  const [status, setStatus] = useState('')
  const sortedMembers = sortMembers(members)
  const manageableIds = sortedMembers
    .filter((member) => getMemberActions(capabilities, member).canEditPermissions)
    .map((member) => member.userId)
  const selected = members.find((member) => member.userId === dialog.userId) ?? null
  const selectedActions = selected ? getMemberActions(capabilities, selected) : null

  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  const openManage = (userId) => {
    const member = members.find((item) => item.userId === userId)

    setStatus('')
    setDialog({ kind: SETTINGS_DIALOGS.manage, userId, name: member ? getMemberLabel(member, t) : '' })
  }

  const openRemove = () => {
    removeMember.reset()
    setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.remove }))
  }

  const backToManage = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.manage }))

  const handleRemove = () => {
    const { name, userId } = dialog

    rememberFallback(manageableIds, userId)
    removeMember.mutateAsync({ calendarId, userId }).then(
      () => {
        closeDialog()
        setStatus(t('members.removed', { name }))
        restoreFocus()
      },
      () => undefined,
    )
  }

  return (
    <div ref={containerRef}>
      <Disclosure title={t('members.title')} headingLevel={2} defaultOpen>
        <div className={styles.stack}>
          <SettingsList
            aria-label={t('members.listLabel')}
            tabIndex={-1}
            className={styles.list}
            {...{ [FOCUS_FALLBACK_ATTRIBUTE]: '' }}
          >
            {sortedMembers.map((member) => (
              <MemberRow
                key={member.userId}
                member={member}
                canManage={getMemberActions(capabilities, member).canEditPermissions}
                onManage={openManage}
              />
            ))}
          </SettingsList>
          <LiveStatus>{status}</LiveStatus>
        </div>
        <MemberPermissionsDialog
          key={dialog.userId}
          open={dialog.kind === SETTINGS_DIALOGS.manage && Boolean(selectedActions?.canEditPermissions)}
          member={selected}
          name={dialog.name}
          calendarId={calendarId}
          canRemove={Boolean(selectedActions?.canRemove)}
          onClose={closeDialog}
          onRemove={openRemove}
        />
        <ConfirmDialog
          open={dialog.kind === SETTINGS_DIALOGS.remove && Boolean(selected)}
          onClose={backToManage}
          onConfirm={handleRemove}
          title={t('removeMember.title', { name: dialog.name })}
          description={t('removeMember.description')}
          confirmLabel={t('removeMember.confirm')}
          pendingLabel={t('removeMember.pending')}
          isPending={removeMember.isPending}
          error={removeMember.error && t(toCalendarSettingsErrorKey(removeMember.error))}
        />
      </Disclosure>
    </div>
  )
}

export default MembersSection
