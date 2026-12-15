import clsx from 'clsx'
import styles from './SettingsRow.module.css'

const SettingsRow = ({ as: Component = 'div', label, trailing, danger, centered, className, ...props }) => (
  <Component className={clsx(styles.row, danger && styles.danger, centered && styles.centered, className)} {...props}>
    <span className={styles.label}>{label}</span>
    {trailing}
  </Component>
)

export default SettingsRow
