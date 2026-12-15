import { useEffect } from 'react'

const findNamedField = (form, field) => form?.elements.namedItem(field)

export const useFocusInvalidField = (formRef, submitRef, fields, actionData, findField = findNamedField) => {
  useEffect(() => {
    if (!actionData) return

    const firstInvalid = fields.find((field) => actionData.fieldErrors?.[field])
    const target = firstInvalid ? findField(formRef.current, firstInvalid) : submitRef.current

    target?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actionData])
}
