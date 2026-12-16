import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { useTheme } from '../../../shared/theme/index.js'
import { useTimeFormat } from '../../../shared/timeFormat/index.js'
import SegmentedControl from '../../../shared/ui/SegmentedControl/SegmentedControl.jsx'
import {
  APPEARANCE_FIELD_NAME,
  APPEARANCE_PREFERENCES,
  TIME_FORMAT_FIELD_NAME,
  TIME_FORMAT_OPTIONS,
} from '../settings.constants.js'
import styles from './DisplaySection.module.css'
import SettingsSection from './SettingsSection.jsx'

const DisplaySection = () => {
  const { t } = useTranslation('settings')
  const appearanceFooterId = useId()
  const timeFormatFooterId = useId()
  const { preference, setPreference } = useTheme()
  const { preference: timeFormat, setPreference: setTimeFormat } = useTimeFormat()
  const appearanceOptions = APPEARANCE_PREFERENCES.map((value) => ({
    value,
    label: t(`display.appearance.options.${value}`),
  }))
  const timeFormatOptions = TIME_FORMAT_OPTIONS.map((value) => ({
    value,
    label: t(`display.timeFormat.options.${value}`),
  }))

  return (
    <SettingsSection title={t('display.title')}>
      <div className={styles.group}>
        <SegmentedControl
          legend={t('display.appearance.legend')}
          name={APPEARANCE_FIELD_NAME}
          options={appearanceOptions}
          value={preference}
          onChange={setPreference}
          aria-describedby={appearanceFooterId}
        />
        <p id={appearanceFooterId} className={styles.footer}>
          {t('display.appearance.footer')}
        </p>
      </div>
      <div className={styles.group}>
        <SegmentedControl
          legend={t('display.timeFormat.legend')}
          name={TIME_FORMAT_FIELD_NAME}
          options={timeFormatOptions}
          value={timeFormat}
          onChange={setTimeFormat}
          aria-describedby={timeFormatFooterId}
        />
        <p id={timeFormatFooterId} className={styles.footer}>
          {t('display.timeFormat.footer')}
        </p>
      </div>
    </SettingsSection>
  )
}

export default DisplaySection
