import clsx from 'clsx'
import styles from './FormError.module.css'

const FormError = ({ children, className }) =>
  children ? (
    <p role="alert" className={clsx(styles.formError, className)}>
      {children}
    </p>
  ) : null

export default FormError
