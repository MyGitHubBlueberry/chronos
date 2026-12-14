export const AUTH_API_PATHS = Object.freeze({
  login: '/auth/login',
  confirmEmail: (token) => `/auth/confirm-email/${encodeURIComponent(token)}`,
})
