import { getViewerTimeZone } from '../dates/viewerTimeZone.js'
import { describeRecurrence } from '../recurrence/describeRecurrence.js'
import { REPEAT_NONE } from './eventForm.constants.js'
import { findRepeatErrors } from './findRepeatErrors.js'
import { toRecurrence } from './toRecurrence.js'
import { toWeekdayShift } from './toWeekdayShift.js'

const describeSavedSeries = ({ recurrence, event, calendarTimeZone, t }) =>
  describeRecurrence(recurrence, {
    t,
    isAllDay: event.isAllDay,
    weekdayShift: toWeekdayShift(new Date(event.occurrenceStart), { isAllDay: event.isAllDay, calendarTimeZone }),
    viewerTimeZone: getViewerTimeZone(),
  })

const describeDraftSeries = ({ values, anchor, calendarTimeZone, t }) => {
  const isDescribable = values.repeat !== REPEAT_NONE && anchor && Object.keys(findRepeatErrors(values)).length === 0

  return isDescribable
    ? describeRecurrence(toRecurrence(values, calendarTimeZone), {
        t,
        isAllDay: values.isAllDay,
        weekdayShift: anchor.weekdayShift,
        viewerTimeZone: getViewerTimeZone(),
      })
    : null
}

export const toRepeatSummary = ({ isEdit, recurrence, event, values, anchor, calendarTimeZone, t }) => {
  if (!isEdit) return describeDraftSeries({ values, anchor, calendarTimeZone, t })

  return recurrence && event ? describeSavedSeries({ recurrence, event, calendarTimeZone, t }) : null
}
