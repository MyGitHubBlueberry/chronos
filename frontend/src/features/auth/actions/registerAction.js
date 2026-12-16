import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { register } from '../api.js'
import { DEV_LINK_PARAM, EMAIL_FIELD, REGISTER_ERROR_KEYS_BY_STATUS, REGISTER_FIELDS } from '../auth.constants.js'
import { registerSchema } from '../auth.schemas.js'
import { withRedirectTarget } from '../redirectTarget.js'
import { withRegistrationDefaults } from '../registerDefaults.js'

export const registerAction = createFormAction({
  schema: registerSchema,
  submit: async ({ [REGISTER_FIELDS.confirmPassword]: _confirmPassword, ...data }) => {
    const result = await register(withRegistrationDefaults(data))
    return { email: data[REGISTER_FIELDS.email], devLink: import.meta.env.DEV ? result?.dev?.link : null }
  },
  errorKeysByStatus: REGISTER_ERROR_KEYS_BY_STATUS,
  redirectTo: ({ email, devLink }, request) =>
    withRedirectTarget(ROUTES.verifyEmail, new URL(request.url).search, {
      [EMAIL_FIELD]: email,
      ...(devLink && { [DEV_LINK_PARAM]: devLink }),
    }),
  echoFields: [REGISTER_FIELDS.login, REGISTER_FIELDS.email],
})
