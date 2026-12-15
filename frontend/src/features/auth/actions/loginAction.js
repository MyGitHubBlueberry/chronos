import { createFormAction } from '../../../shared/forms/index.js'
import { login } from '../api.js'
import { LOGIN_ERROR_KEYS_BY_STATUS, LOGIN_FIELDS } from '../auth.constants.js'
import { loginSchema } from '../auth.schemas.js'
import { resolveRedirectTarget } from '../redirectTarget.js'

export const loginAction = createFormAction({
  schema: loginSchema,
  submit: login,
  errorKeysByStatus: LOGIN_ERROR_KEYS_BY_STATUS,
  redirectTo: (_user, request) => resolveRedirectTarget(request.url),
  echoFields: [LOGIN_FIELDS.login],
})
