import { useState } from 'react'

const toRetained = (notification) => ({ ...notification, isRead: true, canRespond: false })

const byNewestFirst = (a, b) => (Date.parse(b.createdAt) || 0) - (Date.parse(a.createdAt) || 0)

const createRetained = (resetKey) => ({ resetKey, byId: new Map() })

export const useRetainedNotifications = (notifications, resetKey) => {
  const [retained, setRetained] = useState(() => createRetained(resetKey))
  const isCurrent = retained.resetKey === resetKey

  if (!isCurrent) setRetained(createRetained(resetKey))

  const liveIds = new Set(notifications.map((notification) => notification.id))
  const kept = isCurrent ? [...retained.byId.values()].filter((notification) => !liveIds.has(notification.id)) : []
  const rows = kept.length > 0 ? [...notifications, ...kept].sort(byNewestFirst) : notifications

  const retain = (list) =>
    setRetained((current) => ({
      resetKey: current.resetKey,
      byId: new Map([...current.byId, ...list.map((notification) => [notification.id, toRetained(notification)])]),
    }))

  return { rows, retain }
}
