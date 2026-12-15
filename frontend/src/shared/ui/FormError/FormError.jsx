import clsx from 'clsx'
import styles from './FormError.module.css'

const FormError = ({ id, children, className }) =>
  children ? (
    <p id={id} role="alert" className={clsx(styles.formError, className)}>
      {children}
    </p>
  ) : null

export default FormError
