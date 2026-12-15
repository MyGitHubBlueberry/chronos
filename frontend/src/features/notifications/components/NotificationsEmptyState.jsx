import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { BellIcon, ICON_SIZES } from '../../../shared/ui/icons/index.js'
import styles from './NotificationsEmptyState.module.css'

const NotificationsEmptyState = ({ group, showRead, hasNextPage }) => {
  const { t } = useTranslation('notifications')

  return (
    <div className={styles.empty}>
      <BellIcon size={ICON_SIZES.large} className={styles.icon} />
      <p className={styles.title}>{t(`empty.${group}.${showRead ? 'any' : 'unread'}`)}</p>
      {hasNextPage && <p className={styles.hint}>{t('empty.loadMoreHint')}</p>}
      {!hasNextPage && !showRead && <p className={styles.hint}>{t('empty.showReadHint')}</p>}
    </div>
  )
}

export default NotificationsEmptyState
