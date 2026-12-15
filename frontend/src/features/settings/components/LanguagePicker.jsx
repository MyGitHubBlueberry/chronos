import { CheckIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import { LANGUAGE_OPTIONS } from '../settingsLocaleData.js'
import styles from './SettingsOverlays.module.css'

const LanguagePicker = ({ language, onSelect, note }) => (
  <>
    <ul className={styles.optionList}>
      {LANGUAGE_OPTIONS.map((option) => (
        <li key={option.code}>
          <button
            type="button"
            className={styles.option}
            aria-pressed={option.code === language}
            onClick={() => onSelect(option.code)}
          >
            {option.name}
            {option.code === language && <CheckIcon size={ICON_SIZES.medium} className={styles.optionCheck} />}
          </button>
        </li>
      ))}
    </ul>
    <p className={styles.note}>{note}</p>
  </>
)

export default LanguagePicker
