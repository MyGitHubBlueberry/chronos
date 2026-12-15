import { z } from 'zod'
import {
  AUTH_ERROR_KEYS,
  EMAIL_FIELD,
  LOGIN_FIELDS,
  LOGIN_FORBIDDEN_CHAR,
  LOGIN_MAX_LENGTH,
  LOGIN_MIN_LENGTH,
  PASSWORD_MIN_LENGTH,
  REGISTER_FIELDS,
  RESET_PASSWORD_FIELDS,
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

export const emailSchema = z.object({
  [EMAIL_FIELD]: z
    .string({ error: AUTH_ERROR_KEYS.emailRequired })
    .trim()
    .min(1, AUTH_ERROR_KEYS.emailRequired)
    .pipe(z.email({ error: AUTH_ERROR_KEYS.emailInvalid })),
})

export const registerSchema = z
  .object({
    [REGISTER_FIELDS.login]: z
      .string({ error: AUTH_ERROR_KEYS.loginRequired })
      .trim()
      .min(1, AUTH_ERROR_KEYS.loginRequired)
      .min(LOGIN_MIN_LENGTH, AUTH_ERROR_KEYS.loginTooShort)
      .max(LOGIN_MAX_LENGTH, AUTH_ERROR_KEYS.loginTooLong)
      .refine((value) => !value.includes(LOGIN_FORBIDDEN_CHAR), AUTH_ERROR_KEYS.loginInvalidChar),
    [REGISTER_FIELDS.email]: z
      .string({ error: AUTH_ERROR_KEYS.emailRequired })
      .trim()
      .min(1, AUTH_ERROR_KEYS.emailRequired)
      .pipe(z.email({ error: AUTH_ERROR_KEYS.emailInvalid })),
    [REGISTER_FIELDS.password]: z
      .string({ error: AUTH_ERROR_KEYS.passwordRequired })
      .min(1, AUTH_ERROR_KEYS.passwordRequired)
      .min(PASSWORD_MIN_LENGTH, AUTH_ERROR_KEYS.passwordTooShort),
    [REGISTER_FIELDS.confirmPassword]: z
      .string({ error: AUTH_ERROR_KEYS.passwordRequired })
      .min(1, AUTH_ERROR_KEYS.passwordRequired),
  })
  .refine((data) => data[REGISTER_FIELDS.password] === data[REGISTER_FIELDS.confirmPassword], {
    message: AUTH_ERROR_KEYS.passwordsDontMatch,
    path: [REGISTER_FIELDS.confirmPassword],
  })

export const resetPasswordSchema = z
  .object({
    [RESET_PASSWORD_FIELDS.token]: z
      .string({ error: AUTH_ERROR_KEYS.resetTokenMissing })
      .min(1, AUTH_ERROR_KEYS.resetTokenMissing),
    [RESET_PASSWORD_FIELDS.newPassword]: z
      .string({ error: AUTH_ERROR_KEYS.passwordRequired })
      .min(1, AUTH_ERROR_KEYS.passwordRequired)
      .min(PASSWORD_MIN_LENGTH, AUTH_ERROR_KEYS.passwordTooShort),
    [RESET_PASSWORD_FIELDS.confirmPassword]: z
      .string({ error: AUTH_ERROR_KEYS.passwordRequired })
      .min(1, AUTH_ERROR_KEYS.passwordRequired),
  })
  .refine((data) => data[RESET_PASSWORD_FIELDS.newPassword] === data[RESET_PASSWORD_FIELDS.confirmPassword], {
    message: AUTH_ERROR_KEYS.passwordsDontMatch,
    path: [RESET_PASSWORD_FIELDS.confirmPassword],
  })
