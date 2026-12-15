export const NOTIFICATIONS_PAGE_LIMIT = 20

export const FIRST_PAGE = 1

export const UNREAD_COUNT_PAGE_LIMIT = 1

export const NOTIFICATIONS_API_PATHS = Object.freeze({
  list: '/notifications',
  readAll: '/notifications/read-all',
  read: (id) => `/notifications/${encodeURIComponent(id)}/read`,
})

export const INVITES_API_PATHS = Object.freeze({
  accept: (inviteId) => `/invites/${encodeURIComponent(inviteId)}/accept`,
  decline: (inviteId) => `/invites/${encodeURIComponent(inviteId)}/decline`,
})
