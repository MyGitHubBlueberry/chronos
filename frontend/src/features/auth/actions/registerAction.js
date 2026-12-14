import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { register } from '../api.js'
import { REGISTER_ERROR_KEYS_BY_STATUS, REGISTER_FIELDS } from '../auth.constants.js'
import { registerSchema } from '../auth.schemas.js'
import { withRegistrationDefaults } from '../registerDefaults.js'

export const registerAction = createFormAction({
  schema: registerSchema,
  submit: async ({ [REGISTER_FIELDS.confirmPassword]: _confirmPassword, ...data }) => {
    await register(withRegistrationDefaults(data))
    return { email: data[REGISTER_FIELDS.email] }
  },
  errorKeysByStatus: REGISTER_ERROR_KEYS_BY_STATUS,
  redirectTo: ({ email }) => `${ROUTES.verifyEmail}?email=${encodeURIComponent(email)}`,
  echoFields: [REGISTER_FIELDS.login, REGISTER_FIELDS.email],
})
