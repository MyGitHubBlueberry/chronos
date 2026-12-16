import { I18N_LOCALE } from '../../../shared/i18n/i18n.constants.js'
import { useTimeFormat } from '../../../shared/timeFormat/index.js'
import { formatFullDateTime } from '../formatFullDateTime.js'
import { formatRelativeTime } from '../formatRelativeTime.js'
import styles from './NotificationItem.module.css'

const NotificationTime = ({ dateTime, now, className }) => {
  const { hourCycle } = useTimeFormat()
  const fullDateTime = formatFullDateTime(dateTime, I18N_LOCALE, hourCycle)

  return (
    <time dateTime={dateTime} title={fullDateTime} className={className}>
      <bdi aria-hidden="true">{formatRelativeTime(dateTime, now, I18N_LOCALE)}</bdi>
      <span className={styles.srOnly}>{fullDateTime}</span>
    </time>
  )
}

export default NotificationTime
