import { useRef, useState } from 'react'
import { useFocusInvalidField } from '../../../shared/forms/index.js'
import { toFieldErrors } from '../../../shared/forms/toFieldErrors.js'
import { toSettingsFormResult } from '../toSettingsFormResult.js'

export const useSettingsForm = ({ fields, passwordField, findField }) => {
  const formRef = useRef(null)
  const submitRef = useRef(null)
  const [result, setResult] = useState(null)

  useFocusInvalidField(formRef, submitRef, fields, result, findField)

  const validate = (schema, values) => {
    const parsed = schema.safeParse(values)

    setResult(parsed.success ? null : { fieldErrors: toFieldErrors(parsed.error) })

    return parsed.success ? parsed.data : null
  }

  const showError = (error) => {
    const nextResult = toSettingsFormResult(error, { passwordField })

    setResult(nextResult)

    return nextResult
  }

  const clearResult = () => setResult(null)

  return { formRef, submitRef, result, validate, showError, clearResult }
}
