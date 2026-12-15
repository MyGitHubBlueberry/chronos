import { noop, useQueryClient } from '@tanstack/react-query'
import { NavLink } from 'react-router'
import { NOTIFICATIONS_PREFETCH_STALE_TIME_MS } from '../../features/notifications/notifications.constants.js'
import { notificationsInfiniteQueryOptions } from '../../features/notifications/queries/notificationsInfiniteQueryOptions.js'
import { useUnreadNotificationsCount } from '../../features/notifications/queries/useUnreadNotificationsCount.js'
import { useTranslation } from '../../shared/i18n/useTranslation.js'
import IconButton from '../../shared/ui/IconButton/IconButton.jsx'
import { BellIcon } from '../../shared/ui/icons/index.js'
import { ROUTES } from '../routes.constants.js'
import UnreadBadge from './UnreadBadge.jsx'
import styles from './NotificationsBellButton.module.css'

const NotificationsBellButton = ({
  labelKey,
  unreadLabelKey,
  bellRef,
  panelId,
  isPanelAvailable,
  isPanelOpen,
  onTogglePanel,
}) => {
  const { t } = useTranslation('app')
  const queryClient = useQueryClient()
  const unreadCount = useUnreadNotificationsCount()
  const label = unreadCount > 0 ? t(unreadLabelKey, { count: unreadCount }) : t(labelKey)

  const prefetch = () =>
    queryClient
      .infiniteQuery({
        ...notificationsInfiniteQueryOptions({ showRead: false }),
        staleTime: NOTIFICATIONS_PREFETCH_STALE_TIME_MS,
      })
      .catch(noop)

  return (
    <span className={styles.bell}>
      {isPanelAvailable ? (
        <IconButton
          ref={bellRef}
          label={label}
          icon={<BellIcon />}
          aria-expanded={isPanelOpen}
          aria-controls={panelId}
          className={styles.toggle}
          onClick={onTogglePanel}
          onPointerEnter={prefetch}
          onFocus={prefetch}
        />
      ) : (
        <IconButton as={NavLink} to={ROUTES.notifications} label={label} icon={<BellIcon />} />
      )}
      <UnreadBadge count={unreadCount} className={styles.badge} />
    </span>
  )
}

export default NotificationsBellButton
