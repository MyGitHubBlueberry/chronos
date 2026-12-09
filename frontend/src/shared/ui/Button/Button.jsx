import clsx from 'clsx'
import styles from './Button.module.css'

const Button = ({ variant = 'primary', type = 'button', className, ...props }) => {
  const classNames = clsx(styles.button, styles[variant], className)

  return <button type={type} className={classNames} {...props} />
}

export default Button
