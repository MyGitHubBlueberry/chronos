export const utcDateToLocalDay = (value) => {
  const date = new Date(value)

  return new Date(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate())
}
