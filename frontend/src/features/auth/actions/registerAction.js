import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { register } from '../api.js'
import { EMAIL_FIELD, REGISTER_ERROR_KEYS_BY_STATUS, REGISTER_FIELDS } from '../auth.constants.js'
import { registerSchema } from '../auth.schemas.js'
import { withRedirectTarget } from '../redirectTarget.js'
import { withRegistrationDefaults } from '../registerDefaults.js'

export const registerAction = createFormAction({
  schema: registerSchema,
  submit: async ({ [REGISTER_FIELDS.confirmPassword]: _confirmPassword, ...data }) => {
    await register(withRegistrationDefaults(data))
    return { email: data[REGISTER_FIELDS.email] }
  },
  errorKeysByStatus: REGISTER_ERROR_KEYS_BY_STATUS,
  redirectTo: ({ email }, request) =>
    withRedirectTarget(ROUTES.verifyEmail, new URL(request.url).search, { [EMAIL_FIELD]: email }),
  echoFields: [REGISTER_FIELDS.login, REGISTER_FIELDS.email],
})
