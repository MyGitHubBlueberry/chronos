import { useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import { SETTINGS_DIALOGS } from '../settings.constants.js'
import DeleteAccountDialog from './DeleteAccountDialog.jsx'
import LogoutForm from './LogoutForm.jsx'
import SettingsSection from './SettingsSection.jsx'
import styles from './AccountSection.module.css'

const AccountSection = ({ login }) => {
  const { t } = useTranslation('settings')
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, key: 0 })

  const openDeleteDialog = () => setDialog((current) => ({ kind: SETTINGS_DIALOGS.deleteAccount, key: current.key + 1 }))
  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  return (
    <SettingsSection title={t('account.title')}>
      <div className={styles.actions}>
        <LogoutForm />
        <div className={styles.action}>
          <Button variant="destructive" className={styles.button} aria-haspopup="dialog" onClick={openDeleteDialog}>
            {t('account.deleteAccount')}
          </Button>
          <p className={styles.footnote}>{t('account.deleteFooter')}</p>
        </div>
      </div>
      <DeleteAccountDialog
        key={dialog.key}
        open={dialog.kind === SETTINGS_DIALOGS.deleteAccount}
        login={login}
        onClose={closeDialog}
      />
    </SettingsSection>
  )
}

export default AccountSection
