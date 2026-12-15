import clsx from 'clsx'
import styles from './SettingsRow.module.css'

const SettingsRowInfo = ({ label, value }) => (
  <li className={clsx(styles.row, styles.info)}>
    <span className={styles.label}>{label}</span>
    <span className={styles.value}>{value}</span>
  </li>
)

export default SettingsRowInfo
