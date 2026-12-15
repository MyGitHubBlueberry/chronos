import { Link } from 'react-router'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import styles from './NotificationItem.module.css'

const NotificationTitle = ({ id, href, isUnread, isActionable, describedBy, onOpen, children }) => {
  const { t } = useTranslation('notifications')
  const content = (
    <>
      {isUnread && <span className={styles.srOnly}>{`${t('unread')} `}</span>}
      {children}
    </>
  )

  if (href) {
    return (
      <Link id={id} to={href} aria-describedby={describedBy} onClick={onOpen} className={styles.target}>
        {content}
      </Link>
    )
  }

  if (isActionable) {
    return (
      <button id={id} type="button" aria-describedby={describedBy} onClick={onOpen} className={styles.target}>
        {content}
      </button>
    )
  }

  return <span id={id}>{content}</span>
}

export default NotificationTitle
