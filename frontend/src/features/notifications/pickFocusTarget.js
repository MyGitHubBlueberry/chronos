import { NOTIFICATION_ROW_FOCUSABLE_SELECTOR } from './notifications.constants.js'

const firstFocusable = (row) => row.querySelector(NOTIFICATION_ROW_FOCUSABLE_SELECTOR)

export const pickFocusTarget = (row) => {
  if (!row?.parentElement) return null

  const rows = [...row.parentElement.children]
  const index = rows.indexOf(row)

  return (
    rows.slice(index + 1).map(firstFocusable).find(Boolean) ??
    rows.slice(0, index).reverse().map(firstFocusable).find(Boolean) ??
    null
  )
}

export const findNewRowTarget = (list, newIds) =>
  [...(list?.children ?? [])]
    .filter((row) => newIds.has(row.dataset.notificationId))
    .map(firstFocusable)
    .find(Boolean) ?? null
