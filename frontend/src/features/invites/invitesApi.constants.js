export const INVITES_API_PATHS = Object.freeze({
  preview: (token) => `/invites/preview/${encodeURIComponent(token)}`,
  join: (token) => `/invites/join/${encodeURIComponent(token)}`,
  accept: '/invites/accept',
  decline: '/invites/decline',
})
