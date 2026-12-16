import { StatusCodes } from 'http-status-codes'
import { toEventErrorKey } from '../toEventErrorKey.js'
import { EVENT_FORM_ERROR_KEYS, EVENT_FORM_FIELDS, SERVER_FIELD_BY_MESSAGE } from './eventForm.constants.js'

const API_FIELDS = Object.freeze({
  title: () => [EVENT_FORM_FIELDS.title, EVENT_FORM_ERROR_KEYS.titleInvalid],
  description: () => [EVENT_FORM_FIELDS.description, EVENT_FORM_ERROR_KEYS.descriptionTooLong],
  category: () => [EVENT_FORM_FIELDS.categoryId, EVENT_FORM_ERROR_KEYS.categoryMissing],
  color: () => [EVENT_FORM_FIELDS.color, EVENT_FORM_ERROR_KEYS.colorInvalid],
  start_at: (values) => [
    values.isAllDay ? EVENT_FORM_FIELDS.startDate : EVENT_FORM_FIELDS.startTime,
    EVENT_FORM_ERROR_KEYS.startInvalid,
  ],
  duration_minutes: (values) => [
    values.isAllDay ? EVENT_FORM_FIELDS.endDate : EVENT_FORM_FIELDS.endTime,
    EVENT_FORM_ERROR_KEYS.tooLong,
  ],
  recurrence_start: (values) =>
    values.scope
      ? [values.isAllDay ? EVENT_FORM_FIELDS.startDate : EVENT_FORM_FIELDS.startTime, EVENT_FORM_ERROR_KEYS.seriesDayChanged]
      : [EVENT_FORM_FIELDS.repeat, EVENT_FORM_ERROR_KEYS.repeatStartMismatch],
  recurrence: () => [EVENT_FORM_FIELDS.repeat, EVENT_FORM_ERROR_KEYS.repeatInvalid],
  end_at: (values) => [
    values.isAllDay ? EVENT_FORM_FIELDS.endDate : EVENT_FORM_FIELDS.endTime,
    EVENT_FORM_ERROR_KEYS.endBeforeStart,
  ],
})

const apiFieldsOf = (error) => {
  const fromDetails = Object.keys(error.details?.fieldErrors ?? {})
  const fromMessage = SERVER_FIELD_BY_MESSAGE[error.message]

  return fromMessage ? [...fromDetails, fromMessage] : fromDetails
}

export const toServerFieldErrors = (error, values, isFieldShown) => {
  const fieldErrors =
    error?.status === StatusCodes.BAD_REQUEST
      ? Object.fromEntries(
          apiFieldsOf(error)
            .map((apiField) => API_FIELDS[apiField]?.(values))
            .filter((entry) => entry && isFieldShown(entry[0])),
        )
      : {}
  const hasFieldErrors = Object.keys(fieldErrors).length > 0

  return { fieldErrors, formErrorKey: hasFieldErrors ? null : toEventErrorKey(error) }
}
