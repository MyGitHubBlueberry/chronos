import clsx from 'clsx'
import styles from './Link.module.css'

function Link({ as: Component = 'a', className, ...props }) {
  return <Component className={clsx(styles.link, className)} {...props} />
}

export default Link
