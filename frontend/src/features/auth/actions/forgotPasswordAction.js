import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { requestPasswordReset } from '../api.js'
import { DEV_LINK_PARAM, EMAIL_FIELD } from '../auth.constants.js'
import { emailSchema } from '../auth.schemas.js'

export const forgotPasswordAction = createFormAction({
  schema: emailSchema,
  submit: async ({ [EMAIL_FIELD]: email }) => {
    const result = await requestPasswordReset(email)
    return { email, devLink: import.meta.env.DEV ? result?.dev?.link : null }
  },
  errorKeysByStatus: {},
  redirectTo: ({ email, devLink }) => {
    const params = new URLSearchParams({ [EMAIL_FIELD]: email, ...(devLink && { [DEV_LINK_PARAM]: devLink }) })
    return `${ROUTES.forgotPasswordSent}?${params}`
  },
  echoFields: [EMAIL_FIELD],
})
