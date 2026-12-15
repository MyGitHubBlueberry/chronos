import clsx from 'clsx'
import styles from './AgendaEmptyState.module.css'

const AgendaEmptyState = ({ title, text, action, plain = false }) => {
  const Title = plain ? 'p' : 'h3'

  return (
    <div className={clsx(styles.emptyState, plain && styles.plain)}>
      <Title className={styles.title}>{title}</Title>
      {text && <p className={styles.text}>{text}</p>}
      {action && <div className={styles.action}>{action}</div>}
    </div>
  )
}

export default AgendaEmptyState
