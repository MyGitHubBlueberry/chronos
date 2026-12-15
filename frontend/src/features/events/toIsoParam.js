export const toIsoParam = (value) => (value === undefined || value === null ? undefined : new Date(value).toISOString())
