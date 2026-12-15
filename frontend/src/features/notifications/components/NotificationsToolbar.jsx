import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import Button from '../../../shared/ui/Button/Button.jsx'
import Switch from '../../../shared/ui/Switch/Switch.jsx'
import NotificationGroupFilter from './NotificationGroupFilter.jsx'
import styles from './NotificationsToolbar.module.css'

const NotificationsToolbar = ({ group, onGroupChange, showRead, onShowReadChange, canMarkAllRead, onMarkAllRead }) => {
  const { t } = useTranslation('notifications')

  return (
    <div className={styles.toolbar}>
      <NotificationGroupFilter group={group} onGroupChange={onGroupChange} />
      <div className={styles.row}>
        <Switch
          label={t('showRead')}
          checked={showRead}
          onChange={(event) => onShowReadChange(event.target.checked)}
          className={styles.showRead}
        />
        <Button
          variant="default"
          className={styles.markAll}
          aria-disabled={!canMarkAllRead || undefined}
          onClick={canMarkAllRead ? onMarkAllRead : undefined}
        >
          {t('markAllRead')}
        </Button>
      </div>
    </div>
  )
}

export default NotificationsToolbar
