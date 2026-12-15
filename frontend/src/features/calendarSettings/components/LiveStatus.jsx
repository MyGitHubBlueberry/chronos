import clsx from 'clsx'
import styles from './LiveStatus.module.css'

const LiveStatus = ({ children, className }) => (
  <p role="status" className={clsx(styles.status, className)}>
    {children}
  </p>
)

export default LiveStatus
