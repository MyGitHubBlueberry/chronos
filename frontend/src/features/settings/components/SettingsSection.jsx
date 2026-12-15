import { useId } from 'react'
import styles from './SettingsSection.module.css'

const SettingsSection = ({ title, footer, children }) => {
  const headingId = useId()

  return (
    <section className={styles.section} aria-labelledby={headingId}>
      <h2 id={headingId} className={styles.heading}>
        {title}
      </h2>
      {children}
      {footer && <p className={styles.footer}>{footer}</p>}
    </section>
  )
}

export default SettingsSection
