import { useState } from 'react'
import { Form, useLoaderData, useNavigate } from 'react-router'
import { ROUTES } from '../../../app/routes.constants.js'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { ApiError, clearSession, updateSessionUser } from '../../../shared/api/index.js'
import { THEME_PREFERENCES, THEMES, useTheme } from '../../../shared/theme/index.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Switch from '../../../shared/ui/Switch/Switch.jsx'
import ResponsiveOverlay from '../../../shared/ui/ResponsiveOverlay/ResponsiveOverlay.jsx'
import { DIALOG_SIZES } from '../../../shared/ui/Dialog/Dialog.constants.js'
import { ChevronRightIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { updateProfile } from '../../auth/api.js'
import { LOGIN_MAX_LENGTH, LOGIN_MIN_LENGTH } from '../../auth/auth.constants.js'
import SettingsRow from '../components/SettingsRow.jsx'
import rowStyles from '../components/SettingsRow.module.css'
import EditProfileFields from '../components/EditProfileFields.jsx'
import ResetPasswordFlow from '../components/ResetPasswordFlow.jsx'
import LanguagePicker from '../components/LanguagePicker.jsx'
import TimezoneCountryPicker from '../components/TimezoneCountryPicker.jsx'
import DeleteAccountConfirm from '../components/DeleteAccountConfirm.jsx'
import overlayStyles from '../components/SettingsOverlays.module.css'
import { SETTINGS_OVERLAYS } from '../settings.constants.js'
import { LANGUAGE_OPTIONS, regionDisplayName } from '../settingsLocaleData.js'
import styles from './SettingsPage.module.css'

const SettingsPage = () => {
  const { t } = useTranslation('settings')
  const navigate = useNavigate()
  const { user: loaderUser } = useLoaderData()
  const [user, setUser] = useState(loaderUser)
  const { resolvedTheme, setPreference } = useTheme()
  const isDark = resolvedTheme === THEMES.dark

  const [openOverlay, setOpenOverlay] = useState(null)
  const [language] = useState(LANGUAGE_OPTIONS[0].code)
  const [timezone, setTimezone] = useState(user?.timezone ?? '')
  const [country, setCountry] = useState(user?.country_code ?? '')

  const [editDisplayName, setEditDisplayName] = useState('')
  const [editLogin, setEditLogin] = useState('')
  const [profileError, setProfileError] = useState('')
  const [isSavingProfile, setIsSavingProfile] = useState(false)

  const [timezoneCountryError, setTimezoneCountryError] = useState('')
  const [isSavingTimezoneCountry, setIsSavingTimezoneCountry] = useState(false)

  const closeOverlay = () => setOpenOverlay(null)
  const languageName = LANGUAGE_OPTIONS.find((option) => option.code === language)?.name ?? language
  const isEditProfileValid =
    Boolean(editDisplayName) && editLogin.length >= LOGIN_MIN_LENGTH && editLogin.length <= LOGIN_MAX_LENGTH

  const applyUserUpdate = (updated) => {
    setUser(updated)
    updateSessionUser(updated)
  }

  const openEditProfile = () => {
    setEditDisplayName(user?.display_name ?? '')
    setEditLogin(user?.login ?? '')
    setProfileError('')
    setOpenOverlay(SETTINGS_OVERLAYS.editProfile)
  }

  const openTimezoneCountry = () => {
    setTimezoneCountryError('')
    setOpenOverlay(SETTINGS_OVERLAYS.timezoneCountry)
  }

  const handleSaveProfile = async () => {
    setIsSavingProfile(true)
    setProfileError('')
    try {
      const updated = await updateProfile({ display_name: editDisplayName, login: editLogin })
      applyUserUpdate(updated)
      closeOverlay()
    } catch (error) {
      if (!(error instanceof ApiError)) throw error
      setProfileError(error.status === 409 ? t('editProfile.errors.loginInUse') : t('editProfile.errors.unknown'))
    } finally {
      setIsSavingProfile(false)
    }
  }

  const handleSaveTimezoneCountry = async () => {
    setIsSavingTimezoneCountry(true)
    setTimezoneCountryError('')
    try {
      const updated = await updateProfile({ timezone, country_code: country })
      applyUserUpdate(updated)
      closeOverlay()
    } catch (error) {
      if (!(error instanceof ApiError)) throw error
      setTimezoneCountryError(t('timezoneCountry.errors.unknown'))
    } finally {
      setIsSavingTimezoneCountry(false)
    }
  }

  const handleAccountDeleted = () => {
    clearSession()
    navigate(ROUTES.login, { replace: true })
  }

  const trailingValue = (value) => (
    <span className={styles.trailing}>
      {value && <span className={styles.trailingValue}>{value}</span>}
      <ChevronRightIcon size={ICON_SIZES.small} className={styles.chevron} aria-hidden="true" />
    </span>
  )

  return (
    <div className={styles.page}>
      <h2>{t('title')}</h2>
      <div className={styles.panel}>
        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t('sections.profile')}</h3>
          <div className={styles.sectionList}>
            <SettingsRow
              label={user?.display_name}
              trailing={<span className={styles.trailing}>@{user?.login}</span>}
            />
            <SettingsRow
              as="button"
              type="button"
              label={t('profile.editNameLogin')}
              trailing={trailingValue()}
              onClick={openEditProfile}
            />
            <SettingsRow
              as="button"
              type="button"
              label={t('profile.resetPassword')}
              trailing={trailingValue()}
              onClick={() => setOpenOverlay(SETTINGS_OVERLAYS.resetPassword)}
            />
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t('sections.display')}</h3>
          <div className={styles.sectionList}>
            <Switch
              className={rowStyles.row}
              label={t('display.darkMode')}
              checked={isDark}
              onChange={(event) => setPreference(event.target.checked ? THEME_PREFERENCES.dark : THEME_PREFERENCES.light)}
            />
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t('sections.general')}</h3>
          <div className={styles.sectionList}>
            <SettingsRow
              as="button"
              type="button"
              label={t('general.language')}
              trailing={trailingValue(languageName)}
              onClick={() => setOpenOverlay(SETTINGS_OVERLAYS.language)}
            />
            <SettingsRow
              as="button"
              type="button"
              label={t('general.timezoneCountry')}
              trailing={trailingValue(`${regionDisplayName(country)} · ${timezone}`)}
              onClick={openTimezoneCountry}
            />
          </div>
        </section>

        <section className={styles.section}>
          <h3 className={styles.sectionTitle}>{t('sections.account')}</h3>
          <div className={styles.sectionList}>
            <Form method="post" action={ROUTES.logout}>
              <SettingsRow as="button" type="submit" centered label={t('logout')} />
            </Form>
            <SettingsRow
              as="button"
              type="button"
              centered
              danger
              label={t('account.deleteAccount')}
              onClick={() => setOpenOverlay(SETTINGS_OVERLAYS.deleteAccount)}
            />
          </div>
        </section>
      </div>

      <ResponsiveOverlay
        open={openOverlay === SETTINGS_OVERLAYS.editProfile}
        onClose={closeOverlay}
        title={t('editProfile.title')}
        closeLabel={t('close')}
        actions={
          <>
            <Button
              variant="default"
              className={overlayStyles.compactButton}
              onClick={closeOverlay}
              disabled={isSavingProfile}
            >
              {t('cancel')}
            </Button>
            <Button
              className={overlayStyles.compactButton}
              onClick={handleSaveProfile}
              disabled={isSavingProfile || !isEditProfileValid}
            >
              {isSavingProfile ? t('editProfile.saving') : t('editProfile.save')}
            </Button>
          </>
        }
      >
        <EditProfileFields
          displayName={editDisplayName}
          login={editLogin}
          onChangeDisplayName={setEditDisplayName}
          onChangeLogin={setEditLogin}
          labels={{
            displayNameLabel: t('editProfile.displayNameLabel'),
            loginLabel: t('editProfile.loginLabel'),
          }}
          error={profileError}
        />
      </ResponsiveOverlay>

      <ResponsiveOverlay
        open={openOverlay === SETTINGS_OVERLAYS.resetPassword}
        onClose={closeOverlay}
        title={t('resetPassword.title')}
        closeLabel={t('close')}
        size={DIALOG_SIZES.sm}
      >
        <ResetPasswordFlow
          key={openOverlay === SETTINGS_OVERLAYS.resetPassword ? 'open' : 'closed'}
          onCancel={closeOverlay}
          onSuccess={closeOverlay}
          labels={{
            currentPasswordLabel: t('resetPassword.currentPasswordLabel'),
            cancel: t('cancel'),
            continue: t('resetPassword.continue'),
            verifying: t('resetPassword.verifying'),
            newPasswordLabel: t('resetPassword.newPasswordLabel'),
            confirmPasswordLabel: t('resetPassword.confirmPasswordLabel'),
            save: t('resetPassword.save'),
            saving: t('resetPassword.saving'),
            errors: {
              mismatch: t('resetPassword.errors.mismatch'),
              invalidPassword: t('resetPassword.errors.invalidPassword'),
              unknown: t('resetPassword.errors.unknown'),
            },
          }}
        />
      </ResponsiveOverlay>

      <ResponsiveOverlay
        open={openOverlay === SETTINGS_OVERLAYS.language}
        onClose={closeOverlay}
        title={t('language.title')}
        closeLabel={t('close')}
      >
        <LanguagePicker language={language} onSelect={closeOverlay} note={t('language.onlyEnglish')} />
      </ResponsiveOverlay>

      <ResponsiveOverlay
        open={openOverlay === SETTINGS_OVERLAYS.timezoneCountry}
        onClose={closeOverlay}
        title={t('timezoneCountry.title')}
        closeLabel={t('close')}
        actions={
          <>
            <Button
              variant="default"
              className={overlayStyles.compactButton}
              onClick={closeOverlay}
              disabled={isSavingTimezoneCountry}
            >
              {t('cancel')}
            </Button>
            <Button
              className={overlayStyles.compactButton}
              onClick={handleSaveTimezoneCountry}
              disabled={isSavingTimezoneCountry}
            >
              {isSavingTimezoneCountry ? t('timezoneCountry.saving') : t('timezoneCountry.save')}
            </Button>
          </>
        }
      >
        <TimezoneCountryPicker
          open={openOverlay === SETTINGS_OVERLAYS.timezoneCountry}
          timezone={timezone}
          country={country}
          onChangeTimezone={setTimezone}
          onChangeCountry={setCountry}
          labels={{
            timezoneLabel: t('timezoneCountry.timezoneLabel'),
            timezoneSearchLabel: t('timezoneCountry.timezoneSearchLabel'),
            countryLabel: t('timezoneCountry.countryLabel'),
            countrySearchLabel: t('timezoneCountry.countrySearchLabel'),
            clear: t('timezoneCountry.clear'),
          }}
          error={timezoneCountryError}
        />
      </ResponsiveOverlay>

      <ResponsiveOverlay
        open={openOverlay === SETTINGS_OVERLAYS.deleteAccount}
        onClose={closeOverlay}
        title={t('deleteAccount.title')}
        description={t('deleteAccount.description')}
        closeLabel={t('close')}
        size={DIALOG_SIZES.sm}
      >
        <DeleteAccountConfirm
          key={openOverlay === SETTINGS_OVERLAYS.deleteAccount ? 'open' : 'closed'}
          onCancel={closeOverlay}
          onSuccess={handleAccountDeleted}
          labels={{
            passwordLabel: t('deleteAccount.passwordLabel'),
            cancel: t('cancel'),
            confirm: t('deleteAccount.confirm'),
            deleting: t('deleteAccount.deleting'),
            errors: {
              invalidPassword: t('deleteAccount.errors.invalidPassword'),
              unknown: t('deleteAccount.errors.unknown'),
            },
          }}
        />
      </ResponsiveOverlay>
    </div>
  )
}

export default SettingsPage
