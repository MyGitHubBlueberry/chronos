export const AUTH_API_PATHS = Object.freeze({
  login: '/auth/login',
  logout: '/auth/logout',
  register: '/auth/register',
  confirmEmail: (token) => `/auth/confirm-email/${encodeURIComponent(token)}`,
  resendEmailVerification: '/auth/resend-email-verification',
  resendPasswordResetVerification: '/auth/resend-password-reset-verification',
  resetPassword: (token) => `/auth/reset-password/${encodeURIComponent(token)}`,
  updateProfile: '/auth/me',
  verifyPassword: '/auth/verify-password',
  changePassword: '/auth/change-password',
  deleteAccount: '/auth/me',
})
