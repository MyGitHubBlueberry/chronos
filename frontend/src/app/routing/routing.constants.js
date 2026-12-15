import { ROUTES } from '../routes.constants.js'

export const DEFAULT_EXPORT_NAME = 'default'

export const LAZY_EXPORT_MISSING_MESSAGE = 'Lazy route module has no export named'

export const PRELOAD_ERROR_EVENT = 'vite:preloadError'

export const PRELOAD_RELOAD_STORAGE_KEY = 'chronos.preloadErrorReloadAt'

export const PRELOAD_RELOAD_GUARD_MS = 10_000

export const NAVIGATION_IDLE_STATE = 'idle'

export const PREFETCH_IDLE_FALLBACK_DELAY_MS = 1_000

export const GET_FORM_METHOD = 'GET'

export const GUEST_PATHS = Object.freeze([
  ROUTES.login,
  ROUTES.register,
  ROUTES.verifyEmail,
  ROUTES.confirmEmail,
  ROUTES.forgotPassword,
  ROUTES.forgotPasswordSent,
  ROUTES.resetPassword,
  ROUTES.resetPasswordSuccess,
])
