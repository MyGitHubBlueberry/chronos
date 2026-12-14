import clsx from 'clsx'
import styles from './Chip.module.css'

const Chip = ({ selected, color, count, children, type = 'button', className, style, ...props }) => {
  const textLabel = typeof children === 'string' || typeof children === 'number' ? children : undefined
  const chipStyle = color ? { ...style, '--chip-dot-color': color } : style
  const hasCount = count !== undefined && count !== null

  return (
    <button type={type} aria-pressed={selected} className={clsx(styles.chip, className)} style={chipStyle} {...props}>
      {color && <span className={styles.dot} aria-hidden="true" />}
      <span className={styles.label} data-label={textLabel}>
        {children}
      </span>
      {hasCount && <span className={styles.count}>{count}</span>}
    </button>
  )
}

export default Chip
