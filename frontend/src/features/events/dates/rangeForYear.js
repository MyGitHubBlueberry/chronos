export const rangeForYear = (date) => ({
  from: new Date(date.getFullYear(), 0, 1).toISOString(),
  to: new Date(date.getFullYear() + 1, 0, 1).toISOString(),
})
