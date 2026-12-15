import clsx from 'clsx'
import styles from './SettingsGroup.module.css'

const SettingsGroup = ({ className, ...props }) => <div className={clsx(styles.group, className)} {...props} />

export default SettingsGroup
