import styles from './NavigationProgress.module.css'

const NavigationProgress = ({ active }) => (active ? <div className={styles.bar} aria-hidden="true" /> : null)

export default NavigationProgress
