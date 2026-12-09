import { z } from 'zod'
import {
  AUTH_ERROR_KEYS,
  LOGIN_FIELDS,
  LOGIN_MAX_LENGTH,
  LOGIN_MIN_LENGTH,
  PASSWORD_MIN_LENGTH,
} from './auth.constants.js'

export const loginSchema = z.object({
  [LOGIN_FIELDS.login]: z
    .string({ error: AUTH_ERROR_KEYS.loginRequired })
    .trim()
    .min(1, AUTH_ERROR_KEYS.loginRequired)
    .min(LOGIN_MIN_LENGTH, AUTH_ERROR_KEYS.loginTooShort)
    .max(LOGIN_MAX_LENGTH, AUTH_ERROR_KEYS.loginTooLong),
  [LOGIN_FIELDS.password]: z
    .string({ error: AUTH_ERROR_KEYS.passwordRequired })
    .min(1, AUTH_ERROR_KEYS.passwordRequired)
    .min(PASSWORD_MIN_LENGTH, AUTH_ERROR_KEYS.passwordTooShort),
})
