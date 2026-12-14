import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { requestPasswordReset } from '../api.js'
import { EMAIL_FIELD } from '../auth.constants.js'
import { emailSchema } from '../auth.schemas.js'

export const forgotPasswordAction = createFormAction({
  schema: emailSchema,
  submit: async ({ [EMAIL_FIELD]: email }) => {
    await requestPasswordReset(email)
    return email
  },
  errorKeysByStatus: {},
  redirectTo: (email) => `${ROUTES.forgotPasswordSent}?email=${encodeURIComponent(email)}`,
  echoFields: [EMAIL_FIELD],
})
