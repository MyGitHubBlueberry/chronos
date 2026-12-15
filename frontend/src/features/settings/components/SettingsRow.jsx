import styles from './SettingsRow.module.css'

const SettingsRow = ({ label, value }) => (
  <div className={styles.row}>
    <dt className={styles.label}>{label}</dt>
    <dd className={styles.value}>{value}</dd>
  </div>
)

export default SettingsRow
