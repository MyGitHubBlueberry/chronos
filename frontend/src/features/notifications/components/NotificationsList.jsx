import { useEffect, useRef, useState } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { filterByGroup } from '../filterByGroup.js'
import { useNow } from '../hooks/useNow.js'
import { useRetainedNotifications } from '../hooks/useRetainedNotifications.js'
import { NOTIFICATION_GROUP_ALL, NOTIFICATIONS_CLOCK_TICK_MS } from '../notifications.constants.js'
import { findNewRowTarget } from '../pickFocusTarget.js'
import { flattenPages } from '../queries/flattenPages.js'
import { useMarkAllNotificationsRead } from '../queries/useMarkAllNotificationsRead.js'
import { useUnreadNotificationsCount } from '../queries/useUnreadNotificationsCount.js'
import { toNotificationErrorKey } from '../toNotificationErrorKey.js'
import NotificationItem from './NotificationItem.jsx'
import NotificationsEmptyState from './NotificationsEmptyState.jsx'
import NotificationsLoadMore from './NotificationsLoadMore.jsx'
import NotificationsToolbar from './NotificationsToolbar.jsx'
import styles from './NotificationsList.module.css'

const NotificationsList = ({
  notifications,
  hasNextPage,
  fetchNextPage,
  isFetchingNextPage,
  isFetchNextPageError,
  isUpdating = false,
  showRead,
  onShowReadChange,
  onNavigate,
  focusFallbackRef,
}) => {
  const { t } = useTranslation('notifications')
  const [group, setGroup] = useState(NOTIFICATION_GROUP_ALL)
  const [message, setMessage] = useState(null)
  const [focusRequest, setFocusRequest] = useState(null)
  const itemsRef = useRef(null)
  const now = useNow(NOTIFICATIONS_CLOCK_TICK_MS)
  const unreadCount = useUnreadNotificationsCount()
  const markAllRead = useMarkAllNotificationsRead()
  const filterKey = `${showRead}:${group}`
  const { rows, retain } = useRetainedNotifications(notifications, filterKey)
  const visibleNotifications = filterByGroup(rows, group)
  const hasUnread = unreadCount > 0 || rows.some((notification) => !notification.isRead)

  useEffect(() => {
    focusRequest?.resolve()?.focus()
  }, [focusRequest])

  const requestFocus = (element) =>
    setFocusRequest({ resolve: () => (element?.isConnected ? element : focusFallbackRef?.current) })

  const handleGroupChange = (nextGroup) => {
    setMessage(null)
    setGroup(nextGroup)
  }

  const handleShowReadChange = (checked) => {
    setMessage(null)
    onShowReadChange(checked)
  }

  const handleMarkAllRead = () => {
    if (!hasUnread || markAllRead.isPending) return

    setMessage(null)
    retain(rows)
    markAllRead.mutate(undefined, {
      onSuccess: () => setMessage({ text: t('markAllReadDone') }),
      onError: (error) => setMessage({ text: t(toNotificationErrorKey(error)), isError: true }),
    })
  }

  const handleLoadMore = () => {
    if (isFetchingNextPage) return

    const knownIds = new Set(rows.map((notification) => notification.id))

    fetchNextPage().then((result) => {
      if (result.isError) return

      const newIds = new Set(
        flattenPages(result.data)
          .map((notification) => notification.id)
          .filter((id) => !knownIds.has(id)),
      )

      setFocusRequest({
        resolve: () => findNewRowTarget(itemsRef.current, newIds) ?? itemsRef.current ?? focusFallbackRef?.current,
      })
    })
  }

  return (
    <div className={styles.list}>
      <NotificationsToolbar
        group={group}
        onGroupChange={handleGroupChange}
        showRead={showRead}
        onShowReadChange={handleShowReadChange}
        canMarkAllRead={hasUnread && !markAllRead.isPending}
        onMarkAllRead={handleMarkAllRead}
      />
      <p role="status" className={clsx(styles.message, message?.isError && styles.error)}>
        {message?.text ?? ''}
      </p>
      <div aria-busy={isUpdating || undefined} className={clsx(styles.results, isUpdating && styles.updating)}>
        {visibleNotifications.length > 0 ? (
          <ul key={filterKey} ref={itemsRef} role="list" tabIndex={-1} className={styles.items}>
            {visibleNotifications.map((notification) => (
              <NotificationItem
                key={notification.id}
                notification={notification}
                now={now}
                onNavigate={onNavigate}
                onRetain={(notificationToRetain) => retain([notificationToRetain])}
                onRequestFocus={requestFocus}
              />
            ))}
          </ul>
        ) : (
          <NotificationsEmptyState group={group} showRead={showRead} hasNextPage={hasNextPage} />
        )}
      </div>
      {hasNextPage && (
        <NotificationsLoadMore isLoading={isFetchingNextPage} isError={isFetchNextPageError} onLoadMore={handleLoadMore} />
      )}
    </div>
  )
}

export default NotificationsList
