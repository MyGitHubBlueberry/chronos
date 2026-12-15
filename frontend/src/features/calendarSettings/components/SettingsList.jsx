import clsx from 'clsx'
import styles from './SettingsList.module.css'

const SettingsList = ({ className, ...props }) => <ul className={clsx(styles.list, className)} {...props} />

export default SettingsList
