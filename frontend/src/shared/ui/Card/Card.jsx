import clsx from 'clsx'
import { CARD_INTERACTIVE_ELEMENTS, CARD_PADDINGS } from './Card.constants.js'
import styles from './Card.module.css'

const Card = ({
  as: Component = 'div',
  interactive,
  accent,
  muted = false,
  padding = CARD_PADDINGS.md,
  type,
  className,
  style,
  ...props
}) => {
  const isInteractive =
    interactive ??
    (CARD_INTERACTIVE_ELEMENTS.includes(Component) ||
      props.href !== undefined ||
      props.to !== undefined ||
      props.onClick !== undefined)
  const buttonType = Component === 'button' ? (type ?? 'button') : type
  const cardStyle = accent ? { ...style, '--card-accent': accent } : style
  const classNames = clsx(
    styles.card,
    styles[padding],
    isInteractive && styles.interactive,
    accent && styles.accented,
    muted && styles.muted,
    className,
  )

  return <Component type={buttonType} className={classNames} style={cardStyle} {...props} />
}

export default Card
