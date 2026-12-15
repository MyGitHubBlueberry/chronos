import { data, redirect } from 'react-router'
import { StatusCodes } from 'http-status-codes'
import { ApiError } from '../api/index.js'
import { pickValues } from './pickValues.js'
import { toFieldErrors } from './toFieldErrors.js'
import { toFormError } from './toFormError.js'

export const createFormAction =
  ({ schema, submit, errorKeysByStatus, redirectTo, echoFields = [] }) =>
    async ({ request }) => {
      const formValues = Object.fromEntries(await request.formData())
      const values = pickValues(formValues, echoFields)

      const parsed = schema.safeParse(formValues)
      if (!parsed.success) {
        return data({ fieldErrors: toFieldErrors(parsed.error), values }, { status: StatusCodes.BAD_REQUEST })
      }

      try {
        const result = await submit(parsed.data)
        return redirect(typeof redirectTo === 'function' ? redirectTo(result, request) : redirectTo)
      } catch (error) {
        if (!(error instanceof ApiError)) throw error

        const { formError, status } = toFormError(error, errorKeysByStatus)
        return data({ formError, values }, { status })
      }
    }
