import clsx from 'clsx'
import styles from './SurfaceCard.module.css'

const SurfaceCard = ({ children, extra, className }) => (
  <div className={clsx(styles.card, className)}>
    <h4>{children}</h4>
    {extra}
  </div>
)

export default SurfaceCard
