import { useId } from 'react'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Disclosure from '../../../shared/ui/Disclosure/Disclosure.jsx'
import FormError from '../../../shared/ui/FormError/FormError.jsx'
import Switch from '../../../shared/ui/Switch/Switch.jsx'
import { HIDDEN_PREFERENCE_FIELD, PREFERENCE_SWITCHES, RESET_PREFERENCE_COLOR } from '../calendarSettingsView.constants.js'
import { useUpdateCalendarSettingsPreferences } from '../mutations/useUpdateCalendarSettingsPreferences.js'
import { toCalendarSettingsErrorKey } from '../toCalendarSettingsErrorKey.js'
import ColorSwatchField from './ColorSwatchField.jsx'
import SettingsList from './SettingsList.jsx'
import styles from './PreferencesSection.module.css'

const PreferencesSection = ({ calendar, canHide }) => {
  const { t } = useTranslation('calendarSettings')
  const hideNoteId = useId()
  const colorFooterId = useId()
  const { mutate, error } = useUpdateCalendarSettingsPreferences()

  const update = (patch) => mutate({ calendarId: calendar.id, patch })

  return (
    <Disclosure title={t('preferences.title')} headingLevel={2} defaultOpen>
      <div className={styles.stack}>
        <div className={styles.group}>
          <SettingsList>
            {PREFERENCE_SWITCHES.map(({ field, labelKey }) => {
              const isLocked = field === HIDDEN_PREFERENCE_FIELD && !canHide
              const isDisabled = isLocked && !calendar[field]

              return (
                <li key={field} className={styles.row}>
                  <Switch
                    label={t(labelKey)}
                    checked={calendar[field]}
                    disabled={isDisabled}
                    aria-describedby={isLocked ? hideNoteId : undefined}
                    onChange={(event) => update({ [field]: event.target.checked })}
                  />
                </li>
              )
            })}
          </SettingsList>
          {!canHide && (
            <p id={hideNoteId} className={styles.footnote}>
              {t('preferences.hideUnavailable')}
            </p>
          )}
        </div>
        <div className={styles.group}>
          <ColorSwatchField
            label={t('preferences.colorLabel')}
            value={calendar.displayColor}
            describedBy={colorFooterId}
            onChange={(color) => update({ color })}
          />
          <p id={colorFooterId} className={styles.footnote}>
            {t('preferences.colorFooter')}
          </p>
          <Button
            variant="default"
            className={styles.reset}
            aria-disabled={!calendar.preferenceColor}
            onClick={() => calendar.preferenceColor && update({ color: RESET_PREFERENCE_COLOR })}
          >
            {t('preferences.useCalendarColor')}
          </Button>
        </div>
        <FormError>{error && t(toCalendarSettingsErrorKey(error))}</FormError>
      </div>
    </Disclosure>
  )
}

export default PreferencesSection
