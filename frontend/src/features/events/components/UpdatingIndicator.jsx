import Spinner from '../../../shared/ui/Spinner/Spinner.jsx'
import styles from './UpdatingIndicator.module.css'

const UpdatingIndicator = ({ label }) => (
  <span className={styles.updating} aria-hidden="true">
    <Spinner className={styles.spinner} />
    {label}
  </span>
)

export default UpdatingIndicator
