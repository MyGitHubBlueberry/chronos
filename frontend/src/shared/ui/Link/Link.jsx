import clsx from 'clsx'
import styles from './Link.module.css'

const Link = ({ as: Component = 'a', className, ...props }) => <Component className={clsx(styles.link, className)} {...props} />

export default Link
