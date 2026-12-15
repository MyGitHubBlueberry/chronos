export const INVITE_API_PATHS = Object.freeze({
  preview: (token) => `/invites/preview/${encodeURIComponent(token)}`,
  accept: '/invites/accept',
  decline: '/invites/decline',
  joinViaLink: (token) => `/invites/join/${encodeURIComponent(token)}`,
})
