import { useEffect } from 'react'

export const useFocusInvalidField = (formRef, submitRef, fields, actionData) => {
  useEffect(() => {
    if (!actionData) return

    const firstInvalid = fields.find((field) => actionData.fieldErrors?.[field])
    const target = firstInvalid ? formRef.current?.elements.namedItem(firstInvalid) : submitRef.current

    target?.focus()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [actionData])
}
