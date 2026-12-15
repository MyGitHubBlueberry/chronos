import SettingsList from './SettingsList.jsx'
import styles from './SettingsGroup.module.css'

const SettingsGroup = ({ footer, children }) => (
  <div className={styles.group}>
    <SettingsList>{children}</SettingsList>
    {footer && <p className={styles.footer}>{footer}</p>}
  </div>
)

export default SettingsGroup
