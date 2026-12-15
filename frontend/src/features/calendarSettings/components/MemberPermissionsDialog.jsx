import { useState } from 'react'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Checkbox from '../../../shared/ui/Checkbox/Checkbox.jsx'
import Dialog from '../../../shared/ui/Dialog/Dialog.jsx'
import { PERMISSION_GROUPS } from '../calendarSettingsView.constants.js'
import { useUpdateMemberPermissions } from '../mutations/useUpdateMemberPermissions.js'
import styles from './MemberPermissionsDialog.module.css'

const MemberPermissionsDialog = ({ open, member, name, calendarId, canRemove, onClose, onRemove, removeButtonRef }) => {
  const { t } = useTranslation('calendarSettings')
  const { mutateAsync } = useUpdateMemberPermissions()
  const [failedNames, setFailedNames] = useState([])

  const handleChange = async (permission, checked) => {
    setFailedNames((current) => current.filter((item) => item !== permission))

    try {
      await mutateAsync({ calendarId, userId: member.userId, patch: { [permission]: checked } })
    } catch {
      setFailedNames((current) => (current.includes(permission) ? current : [...current, permission]))
    }
  }

  return (
    <Dialog
      open={open}
      onClose={onClose}
      title={t('memberDialog.title', { name: isolate(name) })}
      description={t('memberDialog.description')}
      closeLabel={t('common.close')}
      actions={<Button onClick={onClose}>{t('common.done')}</Button>}
    >
      {member && (
        <>
          {PERMISSION_GROUPS.map((group) => (
            <fieldset key={group.id} className={styles.group}>
              <legend className={styles.legend}>{t(group.labelKey)}</legend>
              {group.names.map((permission) => (
                <Checkbox
                  key={permission}
                  label={t(`permissions.${permission}`)}
                  checked={member.permissions[permission]}
                  onChange={(event) => handleChange(permission, event.target.checked)}
                />
              ))}
            </fieldset>
          ))}
          <div role="alert" className={styles.failures}>
            {failedNames.map((permission) => (
              <p key={permission} className={styles.failure}>
                {t('memberDialog.permissionFailed', { permission: t(`permissions.${permission}`) })}
              </p>
            ))}
          </div>
          {canRemove && (
            <div className={styles.removeRow}>
              <Button ref={removeButtonRef} variant="destructive" className={styles.remove} onClick={onRemove}>
                {t('memberDialog.remove')}
              </Button>
            </div>
          )}
        </>
      )}
    </Dialog>
  )
}

export default MemberPermissionsDialog
