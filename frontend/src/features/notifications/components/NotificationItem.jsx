import { useId, useRef, useState } from 'react'
import clsx from 'clsx'
import { useTranslation } from '../../../shared/i18n/useTranslation.js'
import { isEventInviteNotification } from '../isEventInviteNotification.js'
import { isStaleInviteError } from '../isStaleInviteError.js'
import { INVITE_DECISIONS, INVITE_RESPONSE_DECISIONS, NOTIFICATION_TYPES } from '../notifications.constants.js'
import { pickFocusTarget } from '../pickFocusTarget.js'
import { useMarkNotificationRead } from '../queries/useMarkNotificationRead.js'
import { useRespondToInvite } from '../queries/useRespondToInvite.js'
import { toNotificationErrorKey } from '../toNotificationErrorKey.js'
import { toNotificationHref } from '../toNotificationHref.js'
import { toNotificationText } from '../toNotificationText.js'
import NotificationInviteActions from './NotificationInviteActions.jsx'
import NotificationTime from './NotificationTime.jsx'
import NotificationTitle from './NotificationTitle.jsx'
import styles from './NotificationItem.module.css'

const toRespondedKey = (notification, decision) => {
  if (decision !== INVITE_DECISIONS.accept) return 'actions.declined'

  return notification.type === NOTIFICATION_TYPES.inviteReceived && isEventInviteNotification(notification) ? 'actions.acceptedEvent' : 'actions.accepted'
}

const NotificationItem = ({ notification, now, onNavigate, onRetain, onRequestFocus }) => {
  const { t } = useTranslation('notifications')
  const rowRef = useRef(null)
  const titleId = useId()
  const descriptionId = useId()
  const hintId = useId()
  const markRead = useMarkNotificationRead()
  const respond = useRespondToInvite()
  const [feedback, setFeedback] = useState(null)
  const { title, description } = toNotificationText(t, notification)
  const href = toNotificationHref(notification)
  const isUnread = !notification.isRead
  const isActionable = isUnread && !notification.canRespond
  const hasHint = isUnread && (href !== null || isActionable)
  const pendingDecision = respond.isPending ? respond.variables.decision : null
  const markReadError = markRead.error ? { text: t(toNotificationErrorKey(markRead.error)), isError: true } : null
  const respondedDecision = Object.hasOwn(INVITE_RESPONSE_DECISIONS, notification.response)
    ? INVITE_RESPONSE_DECISIONS[notification.response]
    : null
  const respondedMessage = respondedDecision ? { text: t(toRespondedKey(notification, respondedDecision)) } : null
  const rowMessage = feedback ?? markReadError ?? respondedMessage

  const handleOpen = () => {
    if (href) {
      if (isUnread) markRead.mutate(notification.id)
      onNavigate?.()

      return
    }

    onRetain(notification)
    onRequestFocus(pickFocusTarget(rowRef.current))
    markRead.mutate(notification.id)
  }

  const handleRespond = (decision) => {
    if (respond.isPending) return

    const focusTarget = pickFocusTarget(rowRef.current)

    setFeedback(null)
    onRetain(notification)
    respond
      .mutateAsync({ notificationId: notification.id, inviteId: notification.refId, decision })
      .then(() => {
        setFeedback({ text: t(toRespondedKey(notification, decision)) })
        onRequestFocus(focusTarget)
      })
      .catch((error) => {
        setFeedback({ text: t(toNotificationErrorKey(error)), isError: true })
        if (isStaleInviteError(error)) onRequestFocus(focusTarget)
      })
  }

  return (
    <li ref={rowRef} data-notification-id={notification.id} className={clsx(styles.item, isUnread && styles.unread)}>
      <span className={styles.dot} aria-hidden="true" />
      <div className={styles.body}>
        <div className={styles.header}>
          <p className={styles.title}>
            <NotificationTitle
              id={titleId}
              href={href}
              isUnread={isUnread}
              isActionable={isActionable}
              describedBy={hasHint ? `${descriptionId} ${hintId}` : descriptionId}
              onOpen={handleOpen}
            >
              {title}
            </NotificationTitle>
          </p>
          <NotificationTime dateTime={notification.createdAt} now={now} className={styles.time} />
        </div>
        <p id={descriptionId} className={styles.description}>
          {description}
        </p>
        {notification.canRespond && (
          <NotificationInviteActions
            pendingDecision={pendingDecision}
            describedBy={`${titleId} ${descriptionId}`}
            onRespond={handleRespond}
          />
        )}
        <p role="status" className={clsx(styles.feedback, rowMessage?.isError && styles.error)}>
          {rowMessage?.text ?? ''}
        </p>
        {hasHint && (
          <span id={hintId} hidden>
            {t(href ? 'hints.openAndMarkRead' : 'hints.markRead')}
          </span>
        )}
      </div>
    </li>
  )
}

export default NotificationItem
