import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { formatFullDateTime } from '../formatFullDateTime.js'
import { formatRelativeTime } from '../formatRelativeTime.js'
import styles from './NotificationItem.module.css'

const NotificationTime = ({ dateTime, now, className }) => {
  const fullDateTime = formatFullDateTime(dateTime, I18N_LOCALE)

  return (
    <time dateTime={dateTime} title={fullDateTime} className={className}>
      <span aria-hidden="true">{formatRelativeTime(dateTime, now, I18N_LOCALE)}</span>
      <span className={styles.srOnly}>{fullDateTime}</span>
    </time>
  )
}

export default NotificationTime
