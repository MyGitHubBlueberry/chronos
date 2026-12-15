import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { login } from '../api.js'
import { LOGIN_ERROR_KEYS_BY_STATUS, LOGIN_FIELDS } from '../auth.constants.js'
import { loginSchema } from '../auth.schemas.js'

export const loginAction = createFormAction({
  schema: loginSchema,
  submit: login,
  errorKeysByStatus: LOGIN_ERROR_KEYS_BY_STATUS,
  redirectTo: ROUTES.calendars,
  echoFields: [LOGIN_FIELDS.login],
})
