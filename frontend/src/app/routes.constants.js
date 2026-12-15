export const ROUTES = Object.freeze({
  root: '/',
  login: '/login',
  calendars: '/calendars',
  calendar: '/calendars/:calendarId',
  notifications: '/notifications',
  settings: '/settings',
  register: '/register',
  verifyEmail: '/verify-email',
  confirmEmail: '/confirm-email',
  forgotPassword: '/forgot-password',
  forgotPasswordSent: '/forgot-password/sent',
  resetPassword: '/reset-password',
  resetPasswordSuccess: '/reset-password/success',
  logout: '/logout',
  notFound: '*',
})

export const REDIRECT_TO_PARAM = 'redirectTo'
