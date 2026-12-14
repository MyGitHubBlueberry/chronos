import { StatusCodes } from 'http-status-codes'
import { FORM_ERROR_KEYS } from '../../shared/forms/index.js'

export const LOGIN_MIN_LENGTH = 3
export const LOGIN_MAX_LENGTH = 32
export const PASSWORD_MIN_LENGTH = 8

export const LOGIN_FIELDS = Object.freeze({
  login: 'login',
  password: 'password',
})

export const AUTH_ERROR_KEYS = Object.freeze({
  loginRequired: 'loginRequired',
  loginTooShort: 'loginTooShort',
  loginTooLong: 'loginTooLong',
  passwordRequired: 'passwordRequired',
  passwordTooShort: 'passwordTooShort',
  invalidCredentials: 'invalidCredentials',
  emailNotVerified: 'emailNotVerified',
  ...FORM_ERROR_KEYS,
})

export const LOGIN_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.UNAUTHORIZED]: AUTH_ERROR_KEYS.invalidCredentials,
  [StatusCodes.FORBIDDEN]: AUTH_ERROR_KEYS.emailNotVerified,
})

export const CONFIRM_EMAIL_STATUS = Object.freeze({
  confirmed: 'confirmed',
  invalid: 'invalid',
  network: 'network',
})

export const CONFIRM_EMAIL_TOKEN_PARAM = 'token'
