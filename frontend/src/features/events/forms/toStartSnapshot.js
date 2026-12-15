import { isValidStart } from './isValidStart.js'

export const toStartSnapshot = (values, fallback = null) =>
  isValidStart(values) ? { isAllDay: values.isAllDay, startDate: values.startDate, startTime: values.startTime } : fallback
