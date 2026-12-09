export const pickValues = (formValues, fields) =>
  Object.fromEntries(
    fields.map((field) => {
      const value = formValues[field]
      return [field, typeof value === 'string' ? value.trim() : '']
    }),
  )
