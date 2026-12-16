import { readStartWeekday } from './readStartWeekday.js'
import { sortWeekdays } from './sortWeekdays.js'

export const resolveRepeatWeekdays = (values) => {
  const locked = readStartWeekday(values)

  return sortWeekdays([...values.repeatWeekdays, ...(locked === null ? [] : [locked])])
}
