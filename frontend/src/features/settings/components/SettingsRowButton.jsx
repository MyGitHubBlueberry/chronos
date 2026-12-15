import { ChevronRightIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import styles from './SettingsRow.module.css'

const SettingsRowButton = ({ label, value, onClick, opensDialog = false }) => (
  <li>
    <button
      type="button"
      className={styles.row}
      aria-haspopup={opensDialog ? 'dialog' : undefined}
      onClick={onClick}
    >
      <span className={styles.label}>{label}</span>
      <span className={styles.trailing}>
        {value && <span className={styles.value}>{value}</span>}
        <ChevronRightIcon size={ICON_SIZES.small} className={styles.chevron} />
      </span>
    </button>
  </li>
)

export default SettingsRowButton
