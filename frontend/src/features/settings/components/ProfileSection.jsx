import { useState } from 'react'
import { isolate } from '../../../shared/i18n/isolate.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import LiveStatus from '../../calendarSettings/components/LiveStatus.jsx'
import { SETTINGS_DIALOGS } from '../settings.constants.js'
import PasswordDialog from './PasswordDialog.jsx'
import ProfileDialog from './ProfileDialog.jsx'
import SettingsList from './SettingsList.jsx'
import SettingsRowButton from './SettingsRowButton.jsx'
import SettingsRowInfo from './SettingsRowInfo.jsx'
import SettingsSection from './SettingsSection.jsx'

const ProfileSection = ({ user }) => {
  const { t } = useTranslation('settings')
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, key: 0 })
  const [status, setStatus] = useState('')
  const showsLoginOnly = !user.display_name || user.display_name === user.login
  const nameLoginValue = showsLoginOnly
    ? t('profile.loginValue', { login: isolate(user.login) })
    : t('profile.nameLoginValue', { name: isolate(user.display_name), login: isolate(user.login) })

  const openDialog = (kind) => {
    setStatus('')
    setDialog((current) => ({ kind, key: current.key + 1 }))
  }

  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  const handlePasswordChanged = () => {
    closeDialog()
    setStatus(t('profile.passwordChanged'))
  }

  return (
    <SettingsSection title={t('profile.title')}>
      <SettingsList>
        <SettingsRowButton
          label={t('profile.nameLogin')}
          value={nameLoginValue}
          onClick={() => openDialog(SETTINGS_DIALOGS.profile)}
          opensDialog
        />
        <SettingsRowButton
          label={t('profile.changePassword')}
          onClick={() => openDialog(SETTINGS_DIALOGS.password)}
          opensDialog
        />
        {user.email && <SettingsRowInfo label={t('profile.email')} value={user.email} />}
      </SettingsList>
      <LiveStatus>{status}</LiveStatus>
      <ProfileDialog
        key={`profile-${dialog.key}`}
        open={dialog.kind === SETTINGS_DIALOGS.profile}
        user={user}
        onClose={closeDialog}
      />
      <PasswordDialog
        key={`password-${dialog.key}`}
        open={dialog.kind === SETTINGS_DIALOGS.password}
        login={user.login}
        onClose={closeDialog}
        onChanged={handlePasswordChanged}
      />
    </SettingsSection>
  )
}

export default ProfileSection
