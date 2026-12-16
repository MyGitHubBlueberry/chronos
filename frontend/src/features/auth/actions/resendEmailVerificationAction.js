import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { resendEmailVerification } from '../api.js'
import { DEV_LINK_PARAM, EMAIL_FIELD, EMAIL_RESENT_PARAM, EMAIL_RESENT_VALUE } from '../auth.constants.js'
import { emailSchema } from '../auth.schemas.js'
import { withRedirectTarget } from '../redirectTarget.js'

export const resendEmailVerificationAction = createFormAction({
  schema: emailSchema,
  submit: async ({ [EMAIL_FIELD]: email }) => {
    const result = await resendEmailVerification(email)
    return { email, devLink: import.meta.env.DEV ? result?.dev?.link : null }
  },
  errorKeysByStatus: {},
  redirectTo: ({ email, devLink }, request) =>
    withRedirectTarget(ROUTES.verifyEmail, new URL(request.url).search, {
      [EMAIL_FIELD]: email,
      [EMAIL_RESENT_PARAM]: EMAIL_RESENT_VALUE,
      ...(devLink && { [DEV_LINK_PARAM]: devLink }),
    }),
})
