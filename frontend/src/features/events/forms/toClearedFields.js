import { EVENT_DATE_FIELDS, EVENT_FORM_FIELDS } from './eventForm.constants.js'
import { EVENT_REPEAT_FIELDS, REPEAT_DATE_DEPENDENT_FIELDS, REPEAT_DEPENDENT_FIELDS } from './repeat.constants.js'

export const toClearedFields = (changedFields) => {
  const hasDateChange = changedFields.some((field) => EVENT_DATE_FIELDS.includes(field))
  const hasRepeatChange = changedFields.some((field) => EVENT_REPEAT_FIELDS.includes(field))

  return [
    ...changedFields,
    ...(hasDateChange ? [...EVENT_DATE_FIELDS, ...REPEAT_DATE_DEPENDENT_FIELDS] : []),
    ...(hasRepeatChange ? [EVENT_FORM_FIELDS.repeat] : []),
    ...changedFields.flatMap((field) => REPEAT_DEPENDENT_FIELDS[field] ?? []),
  ]
}
