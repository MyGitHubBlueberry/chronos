import { CALENDAR_VIEW_MODE_CONFIG } from './calendarView.constants.js'
import { rangeForUnit } from './dates/rangeForUnit.js'

export const rangeForCalendarView = (view, date) => rangeForUnit(date, CALENDAR_VIEW_MODE_CONFIG[view].unit)
