import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { resendEmailVerification } from '../api.js'
import { EMAIL_FIELD, EMAIL_RESENT_PARAM, EMAIL_RESENT_VALUE } from '../auth.constants.js'
import { emailSchema } from '../auth.schemas.js'
import { withRedirectTarget } from '../redirectTarget.js'

export const resendEmailVerificationAction = createFormAction({
  schema: emailSchema,
  submit: async ({ [EMAIL_FIELD]: email }) => {
    await resendEmailVerification(email)
    return email
  },
  errorKeysByStatus: {},
  redirectTo: (email, request) =>
    withRedirectTarget(ROUTES.verifyEmail, new URL(request.url).search, {
      [EMAIL_FIELD]: email,
      [EMAIL_RESENT_PARAM]: EMAIL_RESENT_VALUE,
    }),
})
