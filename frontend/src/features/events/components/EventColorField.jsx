import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import ColorSwatchField from '../../../shared/ui/ColorSwatchField/ColorSwatchField.jsx'
import { COLOR_PRESETS } from '../../../shared/ui/ColorSwatchField/colorPresets.constants.js'
import { EVENT_FORM_FIELDS } from '../forms/eventForm.constants.js'
import styles from './EventColorField.module.css'

const EventColorField = ({ value, automaticColor, canUseAutomatic, error, onChange }) => {
  const { t } = useTranslation('events')
  const { t: tColor } = useTranslation('calendar')
  const hintId = useId()
  const presets = COLOR_PRESETS.map((preset) => ({ value: preset.value, label: tColor(preset.nameKey) }))
  const automatic = { value: null, label: t('form.colorAutomatic'), color: automaticColor, isHollow: true }
  const isCustom = Boolean(value) && !presets.some((preset) => preset.value === value)
  const swatches = isCustom ? [{ value, label: value }, ...presets] : presets
  const options = canUseAutomatic ? [automatic, ...swatches] : swatches

  return (
    <div className={styles.field}>
      <ColorSwatchField
        label={t('form.colorLabel')}
        name={EVENT_FORM_FIELDS.color}
        options={options}
        value={value}
        error={error}
        describedBy={canUseAutomatic ? hintId : undefined}
        onChange={onChange}
      />
      {canUseAutomatic && (
        <p id={hintId} className={styles.hint}>
          {t('form.colorAutomaticHint')}
        </p>
      )}
    </div>
  )
}

export default EventColorField
