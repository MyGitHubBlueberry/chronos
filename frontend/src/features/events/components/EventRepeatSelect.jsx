import { ChevronDownIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import styles from './EventRepeatSelect.module.css'

const EventRepeatSelect = ({ options, onChange, ...props }) => (
  <div className={styles.control}>
    <select className={styles.select} onChange={(event) => onChange(event.target.value)} {...props}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
    <ChevronDownIcon size={ICON_SIZES.small} className={styles.chevron} />
  </div>
)

export default EventRepeatSelect
