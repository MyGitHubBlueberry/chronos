export const pickFields = (values, fields) => Object.fromEntries(fields.map((field) => [field, values[field]]))
