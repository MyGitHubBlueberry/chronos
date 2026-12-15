import { useState } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { toCountryName } from '../region/countryOptions.js'
import { CURRENT_LANGUAGE_NAME } from '../region/languageName.js'
import { toTimeZoneLabel } from '../region/timeZoneOptions.js'
import { SETTINGS_DIALOGS } from '../settings.constants.js'
import RegionDialog from './RegionDialog.jsx'
import SettingsGroup from './SettingsGroup.jsx'
import SettingsRowButton from './SettingsRowButton.jsx'
import SettingsRowInfo from './SettingsRowInfo.jsx'
import SettingsSection from './SettingsSection.jsx'

const GeneralSection = ({ user }) => {
  const { t } = useTranslation('settings')
  const [dialog, setDialog] = useState({ kind: SETTINGS_DIALOGS.none, key: 0 })
  const countryCode = user?.country_code?.toUpperCase()
  const country = countryCode ? toCountryName(countryCode) : null
  const timezone = user?.timezone ? toTimeZoneLabel(user.timezone) : null
  const regionValue =
    country && timezone ? t('general.regionValue', { country, timezone }) : country || timezone || t('notSet')

  const openRegionDialog = () => setDialog((current) => ({ kind: SETTINGS_DIALOGS.region, key: current.key + 1 }))
  const closeDialog = () => setDialog((current) => ({ ...current, kind: SETTINGS_DIALOGS.none }))

  return (
    <SettingsSection title={t('general.title')}>
      <SettingsGroup footer={t('general.languageFooter')}>
        <SettingsRowInfo label={t('general.language')} value={CURRENT_LANGUAGE_NAME} />
      </SettingsGroup>
      {user && (
        <SettingsGroup>
          <SettingsRowButton label={t('general.region')} value={regionValue} onClick={openRegionDialog} opensDialog />
        </SettingsGroup>
      )}
      {user && (
        <RegionDialog
          key={dialog.key}
          open={dialog.kind === SETTINGS_DIALOGS.region}
          timezone={user.timezone}
          countryCode={countryCode}
          onClose={closeDialog}
        />
      )}
    </SettingsSection>
  )
}

export default GeneralSection
