import { z } from 'zod'

export const toFieldErrors = (zodError) => {
  const { fieldErrors } = z.flattenError(zodError)
  return Object.fromEntries(Object.entries(fieldErrors).map(([field, keys]) => [field, keys[0]]))
}
