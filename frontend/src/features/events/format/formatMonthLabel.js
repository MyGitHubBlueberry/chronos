import { dateFormatters } from './dateFormatters.js'

export const formatMonthLabel = (days) => {
  const first = days[0]
  const last = days.at(-1)
  const isSameMonth = first.getFullYear() === last.getFullYear() && first.getMonth() === last.getMonth()

  return isSameMonth ? dateFormatters.month.format(first) : dateFormatters.monthRange.formatRange(first, last)
}
