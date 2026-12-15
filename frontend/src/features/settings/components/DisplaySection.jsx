import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useTheme } from '../../../shared/theme/index.js'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import { APPEARANCE_FIELD_NAME, APPEARANCE_PREFERENCES } from '../settings.constants.js'
import SettingsSection from './SettingsSection.jsx'

const DisplaySection = () => {
  const { t } = useTranslation('settings')
  const { preference, setPreference } = useTheme()
  const options = APPEARANCE_PREFERENCES.map((value) => ({
    value,
    label: t(`display.appearance.options.${value}`),
  }))

  return (
    <SettingsSection title={t('display.title')} footer={t('display.appearance.footer')}>
      <SegmentedControl
        legend={t('display.appearance.legend')}
        name={APPEARANCE_FIELD_NAME}
        options={options}
        value={preference}
        onChange={setPreference}
        hideLegend
      />
    </SettingsSection>
  )
}

export default DisplaySection
