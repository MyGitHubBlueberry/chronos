import { ROUTES } from '../../../app/routes.constants.js'
import { createFormAction } from '../../../shared/forms/index.js'
import { resetPassword } from '../api.js'
import { RESET_PASSWORD_ERROR_KEYS_BY_STATUS, RESET_PASSWORD_FIELDS } from '../auth.constants.js'
import { resetPasswordSchema } from '../auth.schemas.js'

export const resetPasswordAction = createFormAction({
  schema: resetPasswordSchema,
  submit: ({ [RESET_PASSWORD_FIELDS.token]: token, [RESET_PASSWORD_FIELDS.newPassword]: newPassword }) =>
    resetPassword(token, newPassword),
  errorKeysByStatus: RESET_PASSWORD_ERROR_KEYS_BY_STATUS,
  redirectTo: ROUTES.resetPasswordSuccess,
})
