import { REDIRECT_TO_PARAM, ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { queryClient } from '../../../shared/query/index.js'
import { hasPendingInvite } from '../../invites/pendingInvite.js'
import { login } from '../api.js'
import { LOGIN_ERROR_KEYS_BY_STATUS, LOGIN_FIELDS } from '../auth.constants.js'
import { loginSchema } from '../auth.schemas.js'
import { resolveRedirectTarget, withRedirectTarget } from '../redirectTarget.js'

const loginAndResetCache = async (credentials) => {
  const user = await login(credentials)
  queryClient.clear()

  return user
}

const toLoggedInHref = (user, request) => {
  const target = resolveRedirectTarget(request.url, hasPendingInvite() ? ROUTES.invite : ROUTES.calendars)

  return user.is_region_confirmed === false
    ? withRedirectTarget(ROUTES.welcome, new URL(request.url).search, { [REDIRECT_TO_PARAM]: target })
    : target
}

export const loginAction = createFormAction({
  schema: loginSchema,
  submit: loginAndResetCache,
  errorKeysByStatus: LOGIN_ERROR_KEYS_BY_STATUS,
  redirectTo: toLoggedInHref,
  echoFields: [LOGIN_FIELDS.login],
})
