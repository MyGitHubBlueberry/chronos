import styles from './AgendaEmptyState.module.css'

const AgendaEmptyState = ({ title, text, action }) => (
  <div className={styles.emptyState}>
    <h3 className={styles.title}>{title}</h3>
    {text && <p className={styles.text}>{text}</p>}
    {action && <div className={styles.action}>{action}</div>}
  </div>
)

export default AgendaEmptyState
