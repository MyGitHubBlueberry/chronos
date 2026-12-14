import clsx from 'clsx'
import styles from './SurfaceCard.module.css'

const SurfaceCard = ({ children, extra, className }) => (
  <div className={clsx(styles.card, className)}>
    <p className={styles.text}>{children}</p>
    {extra}
  </div>
)

export default SurfaceCard
