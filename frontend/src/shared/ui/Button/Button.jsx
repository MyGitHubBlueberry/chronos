import clsx from 'clsx'
import styles from './Button.module.css'

const Button = ({ as: Component = 'button', variant = 'primary', type, className, ...props }) => {
  const classNames = clsx(styles.button, styles[variant], className)
  const buttonType = Component === 'button' ? (type ?? 'button') : type

  return <Component type={buttonType} className={classNames} {...props} />
}

export default Button
