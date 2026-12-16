import { StatusCodes } from 'http-status-codes'
import { FORM_ERROR_KEYS } from '../../shared/forms/index.js'
import { THEME_PREFERENCES } from '../../shared/theme/index.js'
import { TIME_FORMAT_PREFERENCES } from '../../shared/timeFormat/index.js'

export const APPEARANCE_FIELD_NAME = 'appearance'

export const APPEARANCE_PREFERENCES = [THEME_PREFERENCES.system, THEME_PREFERENCES.light, THEME_PREFERENCES.dark]

export const TIME_FORMAT_FIELD_NAME = 'timeFormat'

export const TIME_FORMAT_OPTIONS = [
  TIME_FORMAT_PREFERENCES.system,
  TIME_FORMAT_PREFERENCES.twelveHour,
  TIME_FORMAT_PREFERENCES.twentyFourHour,
]

export const SETTINGS_DIALOGS = Object.freeze({
  none: 'none',
  profile: 'profile',
  password: 'password',
  region: 'region',
  deleteAccount: 'deleteAccount',
})

export const PROFILE_FIELDS = Object.freeze({
  displayName: 'display_name',
  login: 'login',
})

export const PASSWORD_FIELDS = Object.freeze({
  currentPassword: 'current_password',
  newPassword: 'new_password',
  confirmPassword: 'confirm_password',
})

export const DELETE_ACCOUNT_FIELDS = Object.freeze({
  password: 'password',
})

export const REGION_FIELDS = Object.freeze({
  timezone: 'timezone',
  countryCode: 'country_code',
})

export const PROFILE_FIELD_ORDER = Object.freeze([PROFILE_FIELDS.displayName, PROFILE_FIELDS.login])

export const PASSWORD_FIELD_ORDER = Object.freeze([
  PASSWORD_FIELDS.currentPassword,
  PASSWORD_FIELDS.newPassword,
  PASSWORD_FIELDS.confirmPassword,
])

export const DELETE_ACCOUNT_FIELD_ORDER = Object.freeze([DELETE_ACCOUNT_FIELDS.password])

export const REGION_FIELD_ORDER = Object.freeze([REGION_FIELDS.timezone, REGION_FIELDS.countryCode])

export const USERNAME_FIELD = 'username'

export const PASSWORD_STEPS = Object.freeze({
  verify: 'verify',
  choose: 'choose',
})

export const SETTINGS_ERROR_KEYS = Object.freeze({
  displayNameRequired: 'displayNameRequired',
  displayNameInvalid: 'displayNameInvalid',
  loginRequired: 'loginRequired',
  loginTooShort: 'loginTooShort',
  loginTooLong: 'loginTooLong',
  loginHasAt: 'loginHasAt',
  loginInvalid: 'loginInvalid',
  loginTaken: 'loginTaken',
  currentPasswordRequired: 'currentPasswordRequired',
  passwordRequired: 'passwordRequired',
  passwordTooShort: 'passwordTooShort',
  passwordsDontMatch: 'passwordsDontMatch',
  incorrectPassword: 'incorrectPassword',
  timezoneInvalid: 'timezoneInvalid',
  countryInvalid: 'countryInvalid',
  accountMissing: 'accountMissing',
  ...FORM_ERROR_KEYS,
})

export const SETTINGS_API_ERROR_CODES = Object.freeze({
  wrongPassword: 'WRONG_PASSWORD',
})

export const SETTINGS_SERVER_FIELD_ERROR_KEYS = Object.freeze({
  [PROFILE_FIELDS.displayName]: SETTINGS_ERROR_KEYS.displayNameInvalid,
  [PROFILE_FIELDS.login]: SETTINGS_ERROR_KEYS.loginInvalid,
  [REGION_FIELDS.timezone]: SETTINGS_ERROR_KEYS.timezoneInvalid,
  [REGION_FIELDS.countryCode]: SETTINGS_ERROR_KEYS.countryInvalid,
})

export const SETTINGS_ERROR_KEYS_BY_STATUS = Object.freeze({
  [StatusCodes.NOT_FOUND]: SETTINGS_ERROR_KEYS.accountMissing,
})

export const SETTINGS_MUTATION_KEYS = Object.freeze({
  updateProfile: ['settings', 'updateProfile'],
  verifyPassword: ['settings', 'verifyPassword'],
  changePassword: ['settings', 'changePassword'],
  deleteAccount: ['settings', 'deleteAccount'],
})
