import { StatusCodes } from 'http-status-codes'
import { FORM_ERROR_KEYS } from '../../shared/forms/index.js'

export const LOGIN_MIN_LENGTH = 3
export const LOGIN_MAX_LENGTH = 32
export const LOGIN_FORBIDDEN_CHAR = '@'
export const PASSWORD_MIN_LENGTH = 8
export const COUNTRY_CODE_PATTERN = /^[A-Z]{2}$/

export const LOGIN_FIELDS = Object.freeze({
  login: 'login',
  password: 'password',
})

export const EMAIL_FIELD = 'email'

export const EMAIL_RESENT_PARAM = 'resent'
export const EMAIL_RESENT_VALUE = '1'

export const DEV_LINK_PARAM = 'dev_link'

export const REGISTER_FIELDS = Object.freeze({
  login: 'login',
  email: 'email',
  password: 'password',
  confirmPassword: 'confirm_password',
})

export const RESET_PASSWORD_FIELDS = Object.freeze({
  token: 'token',
  newPassword: 'new_password',
  confirmPassword: 'confirm_password',
})

export const AUTH_ERROR_KEYS = Object.freeze({
  loginRequired: 'loginRequired',
  loginTooShort: 'loginTooShort',
  loginTooLong: 'loginTooLong',
  loginInvalidChar: 'loginInvalidChar',
  passwordRequired: 'passwordRequired',
  passwordTooShort: 'passwordTooShort',
  invalidCredentials: 'invalidCredentials',
  emailNotVerified: 'emailNotVerified',
  emailRequired: 'emailRequired',
  emailInvalid: 'emailInvalid',
  passwordsDontMatch: 'passwordsDontMatch',
  accountExists: 'accountExists',
  resetTokenInvalid: 'resetTokenInvalid',
  resetTokenMissing: 'resetTokenMissing',
  ...FORM_ERROR_KEYS,
})

export const LOGIN_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.UNAUTHORIZED]: AUTH_ERROR_KEYS.invalidCredentials,
  [StatusCodes.FORBIDDEN]: AUTH_ERROR_KEYS.emailNotVerified,
})

export const REGISTER_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.CONFLICT]: AUTH_ERROR_KEYS.accountExists,
})

export const RESET_PASSWORD_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.BAD_REQUEST]: AUTH_ERROR_KEYS.resetTokenInvalid,
})

export const RESET_PASSWORD_TOKEN_PARAM = 'token'

export const CONFIRM_EMAIL_STATUS = Object.freeze({
  confirmed: 'confirmed',
  invalid: 'invalid',
  network: 'network',
})

export const CONFIRM_EMAIL_TOKEN_PARAM = 'token'

export const REDIRECT_PLACEHOLDER_ORIGIN = 'http://redirect-check.invalid'
