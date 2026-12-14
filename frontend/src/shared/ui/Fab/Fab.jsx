import clsx from 'clsx'
import { PlusIcon } from '../icons/index.js'
import { FAB_ICON_SIZE } from './Fab.constants.js'
import styles from './Fab.module.css'

const Fab = ({ as: Component = 'button', label, icon, type, className, ...props }) => {
  const buttonType = Component === 'button' ? (type ?? 'button') : type

  return (
    <Component type={buttonType} aria-label={label} className={clsx(styles.fab, className)} {...props}>
      <span className={styles.glyph} aria-hidden="true">
        {icon ?? <PlusIcon size={FAB_ICON_SIZE} />}
      </span>
      <span className={styles.tooltip} aria-hidden="true">
        {label}
      </span>
    </Component>
  )
}

export default Fab
