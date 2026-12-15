import clsx from 'clsx'
import styles from './Spinner.module.css'

const Spinner = ({ className }) => <span className={clsx(styles.spinner, className)} aria-hidden="true" />

export default Spinner
