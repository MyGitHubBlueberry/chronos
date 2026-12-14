import clsx from 'clsx'
import { ICON_BUTTON_SIZES, ICON_BUTTON_VARIANTS } from './IconButton.constants.js'
import styles from './IconButton.module.css'

const IconButton = ({
  as: Component = 'button',
  label,
  icon,
  size = ICON_BUTTON_SIZES.md,
  variant = ICON_BUTTON_VARIANTS.plain,
  pressed,
  type,
  className,
  ...props
}) => {
  const classNames = clsx(styles.iconButton, styles[size], styles[variant], className)
  const buttonType = Component === 'button' ? (type ?? 'button') : type

  return (
    <Component type={buttonType} aria-label={label} aria-pressed={pressed} className={classNames} {...props}>
      <span className={styles.glyph} aria-hidden="true">
        {icon}
      </span>
      <span className={styles.tooltip} aria-hidden="true">
        {label}
      </span>
    </Component>
  )
}

export default IconButton
