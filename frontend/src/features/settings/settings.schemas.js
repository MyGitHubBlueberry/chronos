import { z } from 'zod'
import {
  COUNTRY_CODE_PATTERN,
  LOGIN_FORBIDDEN_CHAR,
  LOGIN_MAX_LENGTH,
  LOGIN_MIN_LENGTH,
  PASSWORD_MIN_LENGTH,
} from '../auth/auth.constants.js'
import {
  DELETE_ACCOUNT_FIELDS,
  PASSWORD_FIELDS,
  PROFILE_FIELDS,
  REGION_FIELDS,
  SETTINGS_ERROR_KEYS,
} from './settings.constants.js'

const currentPasswordField = z
  .string({ error: SETTINGS_ERROR_KEYS.currentPasswordRequired })
  .min(1, SETTINGS_ERROR_KEYS.currentPasswordRequired)

const newPasswordField = z
  .string({ error: SETTINGS_ERROR_KEYS.passwordRequired })
  .min(1, SETTINGS_ERROR_KEYS.passwordRequired)
  .min(PASSWORD_MIN_LENGTH, SETTINGS_ERROR_KEYS.passwordTooShort)

export const profileSchema = z.object({
  [PROFILE_FIELDS.displayName]: z
    .string({ error: SETTINGS_ERROR_KEYS.displayNameRequired })
    .trim()
    .min(1, SETTINGS_ERROR_KEYS.displayNameRequired)
    .optional(),
  [PROFILE_FIELDS.login]: z
    .string({ error: SETTINGS_ERROR_KEYS.loginRequired })
    .trim()
    .min(1, SETTINGS_ERROR_KEYS.loginRequired)
    .min(LOGIN_MIN_LENGTH, SETTINGS_ERROR_KEYS.loginTooShort)
    .max(LOGIN_MAX_LENGTH, SETTINGS_ERROR_KEYS.loginTooLong)
    .refine((value) => !value.includes(LOGIN_FORBIDDEN_CHAR), SETTINGS_ERROR_KEYS.loginHasAt)
    .optional(),
})

export const currentPasswordSchema = z.object({
  [PASSWORD_FIELDS.currentPassword]: currentPasswordField,
})

export const newPasswordSchema = z
  .object({
    [PASSWORD_FIELDS.newPassword]: newPasswordField,
    [PASSWORD_FIELDS.confirmPassword]: z
      .string({ error: SETTINGS_ERROR_KEYS.passwordRequired })
      .min(1, SETTINGS_ERROR_KEYS.passwordRequired),
  })
  .refine((data) => data[PASSWORD_FIELDS.newPassword] === data[PASSWORD_FIELDS.confirmPassword], {
    message: SETTINGS_ERROR_KEYS.passwordsDontMatch,
    path: [PASSWORD_FIELDS.confirmPassword],
  })

export const deleteAccountSchema = z.object({
  [DELETE_ACCOUNT_FIELDS.password]: currentPasswordField,
})

export const regionSchema = z.object({
  [REGION_FIELDS.timezone]: z.string().trim().min(1, SETTINGS_ERROR_KEYS.timezoneInvalid).optional(),
  [REGION_FIELDS.countryCode]: z
    .string()
    .trim()
    .toUpperCase()
    .regex(COUNTRY_CODE_PATTERN, SETTINGS_ERROR_KEYS.countryInvalid)
    .optional(),
})
