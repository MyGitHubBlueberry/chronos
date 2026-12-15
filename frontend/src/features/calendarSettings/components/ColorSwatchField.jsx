import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import SharedColorSwatchField from '../../../shared/ui/ColorSwatchField/ColorSwatchField.jsx'
import { SETTINGS_COLORS } from '../calendarSettingsView.constants.js'

const ColorSwatchField = (props) => {
  const { t } = useTranslation('calendarSettings')
  const options = SETTINGS_COLORS.map(({ value, nameKey }) => ({ value, label: t(nameKey) }))

  return <SharedColorSwatchField {...props} options={options} />
}

export default ColorSwatchField
