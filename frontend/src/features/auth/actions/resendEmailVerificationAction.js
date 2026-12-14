import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { resendEmailVerification } from '../api.js'
import { EMAIL_FIELD } from '../auth.constants.js'
import { emailSchema } from '../auth.schemas.js'

export const resendEmailVerificationAction = createFormAction({
  schema: emailSchema,
  submit: async ({ [EMAIL_FIELD]: email }) => {
    await resendEmailVerification(email)
    return email
  },
  errorKeysByStatus: {},
  redirectTo: (email) => `${ROUTES.verifyEmail}?email=${encodeURIComponent(email)}`,
})
