export const addMonths = (date, amount) => {
  const target = new Date(date.getFullYear(), date.getMonth() + amount, 1)
  const lastDayOfTarget = new Date(target.getFullYear(), target.getMonth() + 1, 0).getDate()

  return new Date(target.getFullYear(), target.getMonth(), Math.min(date.getDate(), lastDayOfTarget))
}
