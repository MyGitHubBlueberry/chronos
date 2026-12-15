import clsx from 'clsx'
import styles from './InlineError.module.css'

const InlineError = ({ children, className }) => (
  <p role="alert" className={clsx(styles.error, className)}>
    {children}
  </p>
)

export default InlineError
